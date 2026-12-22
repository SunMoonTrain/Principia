// 在无头 Edge/Chrome 里把一节的页面在窄屏下看一遍，报出排版毛病：
//   node_modules/.bin/tsx tools/check/page.ts <小节 id> [--width 768] [--theme light|dark] [--shots <目录>] [--json] [--build] [--stale-ok]
// 自己起一个服务（空闲端口，数据目录在系统临时目录里，绝不碰仓库的 progress/），用临时的浏览器配置经 CDP 控制，
// 点开 8 道题的全部提示和解答，量横向滚动、KaTeX 报错、行内公式断行、行间公式要拖、伸出容器、图和动画、SVG 文字、控制台报错。
// 用的是这个文件所在的工作树的 dist/ 和 server/。退出码：0 没毛病，1 有毛病，2 工具本身出错。

import { spawn, spawnSync, type ChildProcess } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Cdp } from './cdp.ts';
import { formatText, parseArgs, USAGE, type Issue, type PageCheckOptions, type PageCheckResult, type Rect, type SvgSummary } from './page-report.ts';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..', '..');
const BROWSERS = [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
];

class ToolError extends Error {}

// unref：比赛用的等待不拖住进程退出
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const raceSleep = (ms: number) => new Promise((r) => setTimeout(r, ms).unref());
const t0 = Date.now();
const debug = (s: string): void => {
  if (process.env.PAGE_CHECK_DEBUG) process.stderr.write(`[${((Date.now() - t0) / 1000).toFixed(2)}] ${s}\n`);
};

// ---------- 收尾：浏览器、服务、临时目录，正常结束、出错、被打断都要清掉 ----------

const live: { browser?: ChildProcess; server?: ChildProcess; cdp?: Cdp; tmp?: string } = {};

function alive(p: ChildProcess | undefined): p is ChildProcess {
  return !!p && p.exitCode === null && p.signalCode === null;
}

function killTree(p: ChildProcess | undefined): void {
  if (!alive(p) || p.pid === undefined) return;
  if (process.platform === 'win32') spawnSync('taskkill', ['/PID', String(p.pid), '/T', '/F'], { stdio: 'ignore' });
  else p.kill('SIGKILL');
}

function waitExit(p: ChildProcess | undefined, ms: number): Promise<void> {
  if (!alive(p)) return Promise.resolve();
  return new Promise((resolve) => {
    const t = setTimeout(resolve, ms).unref();
    p.once('exit', () => {
      clearTimeout(t);
      resolve();
    });
  });
}

function removeTmp(): void {
  if (!live.tmp) return;
  try {
    fs.rmSync(live.tmp, { recursive: true, force: true, maxRetries: 20, retryDelay: 150 });
    live.tmp = undefined;
  } catch {
    // 'exit' 里再试一次
  }
}

async function cleanup(): Promise<void> {
  if (live.cdp && alive(live.browser)) {
    await Promise.race([live.cdp.send('Browser.close').catch(() => undefined), raceSleep(2000)]);
  }
  live.cdp?.close();
  live.cdp = undefined;
  await waitExit(live.browser, 3000);
  killTree(live.browser);
  await waitExit(live.browser, 3000);
  killTree(live.server);
  await waitExit(live.server, 3000);
  removeTmp();
}

process.on('exit', () => {
  // 最后的保险：同步地停进程、删目录
  killTree(live.browser);
  killTree(live.server);
  removeTmp();
});
for (const sig of ['SIGINT', 'SIGTERM', 'SIGBREAK', 'SIGHUP'] as const) {
  process.on(sig, () => {
    process.stderr.write(`\n收到 ${sig}，正在关浏览器和服务…\n`);
    void cleanup().finally(() => process.exit(130));
  });
}

// ---------- 准备 ----------

function newestMtime(dir: string): number {
  let t = 0;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    t = Math.max(t, e.isDirectory() ? newestMtime(p) : fs.statSync(p).mtimeMs);
  }
  return t;
}

function checkDist(o: PageCheckOptions, log: (s: string) => void): void {
  const contentDir = path.join(root, 'content', ...o.lesson.split('.'));
  if (!fs.existsSync(contentDir)) throw new ToolError(`找不到这一节的内容目录 ${path.relative(root, contentDir)}`);
  if (o.build) {
    log('先构建：npm run build …');
    const r = spawnSync('npm run build', { cwd: root, shell: true, stdio: ['ignore', o.json ? 2 : 'inherit', 'inherit'] });
    if (r.status !== 0) throw new ToolError('npm run build 失败了');
  }
  const index = path.join(root, 'dist', 'index.html');
  if (!fs.existsSync(index)) throw new ToolError('还没有 dist/：先跑 npm run build（或者加 --build）');
  const graph = path.join(root, 'dist', 'data', 'graph.json');
  if (!fs.existsSync(graph) || !fs.readFileSync(graph, 'utf8').includes(`"${o.lesson}"`)) {
    throw new ToolError(`dist/ 里没有小节 ${o.lesson}：先跑 npm run build（或者加 --build）`);
  }
  const built = fs.statSync(index).mtimeMs;
  if (newestMtime(contentDir) > built + 1000) {
    const msg = `dist/ 比这一节的内容文件旧（内容改过以后还没构建）：先跑 npm run build，或者加 --build`;
    if (!o.staleOk) throw new ToolError(msg + '；确定要查旧的就加 --stale-ok');
    log(`注意：${msg}`);
  }
}

function freePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const s = net.createServer();
    s.once('error', reject);
    s.listen(0, '127.0.0.1', () => {
      const port = (s.address() as net.AddressInfo).port;
      s.close(() => resolve(port));
    });
  });
}

async function startServer(dataDir: string): Promise<number> {
  const tsx = import.meta.resolve('tsx');
  for (let attempt = 0; attempt < 3; attempt++) {
    const port = await freePort();
    let output = '';
    const child = spawn(process.execPath, ['--import', tsx, path.join(root, 'server', 'main.ts'), '--port', String(port), '--data', dataDir], {
      cwd: root,
      stdio: ['ignore', 'pipe', 'pipe'],
      windowsHide: true,
    });
    live.server = child;
    child.stdout.on('data', (d: Buffer) => (output += d.toString()));
    child.stderr.on('data', (d: Buffer) => (output += d.toString()));
    const end = Date.now() + 30000;
    while (Date.now() < end && alive(child)) {
      try {
        const r = await fetch(`http://127.0.0.1:${port}/api/progress`, { signal: AbortSignal.timeout(1000) });
        if (r.ok) return port;
      } catch {
        // 还没起来
      }
      await sleep(150);
    }
    killTree(child);
    await waitExit(child, 3000);
    if (!/EADDRINUSE/.test(output)) throw new ToolError(`服务没起来：${output.trim().slice(-400) || '没有输出'}`);
  }
  throw new ToolError('服务没起来：连着三次端口被占');
}

async function startBrowser(profile: string, width: number): Promise<Cdp> {
  const exe = BROWSERS.find((b) => fs.existsSync(b));
  if (!exe) throw new ToolError(`找不到 Edge 或 Chrome：${BROWSERS.join('、')}`);
  // Windows 有时给父进程带上 __COMPAT_LAYER（兼容层），子进程会继承。Edge 见到它就换一个新进程、自己退出，
  // 这里便以为浏览器没起来，新进程也没人停。所以启动前去掉。
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => k.toUpperCase() !== '__COMPAT_LAYER'));
  const child = spawn(
    exe,
    [
      '--headless=new',
      '--remote-debugging-port=0',
      '--remote-debugging-address=127.0.0.1',
      `--user-data-dir=${profile}`,
      `--window-size=${width},1000`,
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-extensions',
      '--disable-sync',
      '--disable-background-networking',
      '--disable-component-update',
      '--disable-features=Translate,msEdgeSidebarV2,EdgeCollections',
      '--mute-audio',
      '--hide-scrollbars',
      'about:blank',
    ],
    { stdio: 'ignore', windowsHide: true, env },
  );
  live.browser = child;
  const portFile = path.join(profile, 'DevToolsActivePort');
  const end = Date.now() + 20000;
  let port = 0;
  while (Date.now() < end && alive(child)) {
    try {
      port = Number(fs.readFileSync(portFile, 'utf8').split('\n')[0]);
      if (port) break;
    } catch {
      // 还没写出来
    }
    await sleep(100);
  }
  if (!port) throw new ToolError(`浏览器没起来（${path.basename(exe)}）`);
  let target: { type: string; webSocketDebuggerUrl: string } | undefined;
  for (let i = 0; i < 50 && !target; i++) {
    try {
      const list = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()) as { type: string; webSocketDebuggerUrl: string }[];
      target = list.find((t) => t.type === 'page');
    } catch {
      // 再等等
    }
    if (!target) await sleep(100);
  }
  if (!target) throw new ToolError('浏览器里没有页面可以控制');
  const cdp = await Cdp.connect(target.webSocketDebuggerUrl);
  live.cdp = cdp;
  return cdp;
}

// ---------- 主流程 ----------

interface ProbeResult {
  page: PageCheckResult['page'];
  issues: Issue[];
  svgs: SvgSummary[];
}

async function check(o: PageCheckOptions, log: (s: string) => void): Promise<PageCheckResult> {
  const t0 = Date.now();
  checkDist(o, log);
  live.tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'principia-page-check-'));
  const dataDir = path.join(live.tmp, 'data');
  const profile = path.join(live.tmp, 'profile');
  fs.mkdirSync(dataDir);
  fs.mkdirSync(profile);

  const [port, cdp] = await Promise.all([startServer(dataDir), startBrowser(profile, o.width)]);
  debug(`服务 ${port}、浏览器都起来了`);
  const url = `http://127.0.0.1:${port}/lesson/${o.lesson}`;
  const issues: Issue[] = [];

  // 控制台报错、没加载出来的资源
  const requests = new Map<string, string>();
  cdp.on('Runtime.consoleAPICalled', (p) => {
    if (p.type !== 'error' && p.type !== 'assert') return;
    const args = (p.args as { value?: unknown; description?: string }[]) ?? [];
    issues.push({ kind: 'console', severity: 'error', where: '控制台', detail: args.map((a) => (a.value !== undefined ? String(a.value) : (a.description ?? ''))).join(' ').slice(0, 300) });
  });
  cdp.on('Runtime.exceptionThrown', (p) => {
    const d = p.exceptionDetails as { text: string; exception?: { description?: string } };
    issues.push({ kind: 'console', severity: 'error', where: '控制台', detail: `未捕获的异常：${(d.exception?.description ?? d.text).split('\n')[0]}` });
  });
  cdp.on('Log.entryAdded', (p) => {
    const e = p.entry as { level: string; source: string; text: string; url?: string };
    if (e.level !== 'error' || e.source === 'network') return; // 网络错误下面按请求报
    issues.push({ kind: 'console', severity: 'error', where: '控制台', detail: `${e.text}${e.url ? `（${e.url}）` : ''}`.slice(0, 300) });
  });
  cdp.on('Network.requestWillBeSent', (p) => requests.set(p.requestId as string, (p.request as { url: string }).url));
  cdp.on('Network.responseReceived', (p) => {
    const r = p.response as { status: number; url: string };
    if (r.status >= 400) issues.push({ kind: 'network', severity: 'error', where: '网络', detail: `${r.status} ${r.url}` });
  });
  cdp.on('Network.loadingFailed', (p) => {
    if (p.canceled) return;
    issues.push({ kind: 'network', severity: 'error', where: '网络', detail: `${p.errorText as string} ${requests.get(p.requestId as string) ?? ''}` });
  });

  await Promise.all([cdp.send('Page.enable'), cdp.send('Runtime.enable'), cdp.send('Log.enable'), cdp.send('Network.enable')]);
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: o.width, height: 1000, deviceScaleFactor: 1, mobile: false });
  await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: o.theme }, { name: 'prefers-reduced-motion', value: 'reduce' }] });
  const probe = fs.readFileSync(path.join(here, 'page-probe.js'), 'utf8');
  await cdp.send('Page.addScriptToEvaluateOnNewDocument', { source: `try { localStorage.setItem('principia.theme', ${JSON.stringify(o.theme)}); } catch {}\n${probe}` });
  const loaded = new Promise<void>((resolve) => cdp.on('Page.loadEventFired', () => resolve()));
  await cdp.send('Page.navigate', { url });
  await Promise.race([loaded, raceSleep(30000)]);

  const ready = await cdp.evaluate<{ ok: boolean; reason?: string; problems?: number }>('window.__pageCheck.ready(40000)', 60000);
  if (!ready.ok) throw new ToolError(`页面没有显示出这一节：${ready.reason}`);
  debug('页面出来了');
  const expanded = await cdp.evaluate<{ clicks: number; left: string[] }>('window.__pageCheck.expand()', 60000);
  for (const l of expanded.left) issues.push({ kind: 'expand', severity: 'error', where: l.split('：')[0], detail: `还有没点开的：${l.split('：')[1]}` });
  await cdp.evaluate('window.__pageCheck.scrollThrough()', 60000);
  await cdp.evaluate('document.fonts.ready.then(() => true)');
  debug('点开、滚完了');
  const probed = await cdp.evaluate<ProbeResult>('window.__pageCheck.measure()', 60000);
  // 页面里量的放前面，控制台、网络放后面
  const all = [...probed.issues, ...issues];

  const shots: string[] = [];
  if (o.shots) {
    const dir = path.resolve(o.shots);
    fs.mkdirSync(dir, { recursive: true });
    const shoot = async (file: string, rect: Rect): Promise<void> => {
      const r = await cdp.send<{ data: string }>('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { ...rect, scale: 1 } }, 60000);
      fs.writeFileSync(file, Buffer.from(r.data, 'base64'));
      shots.push(file);
    };
    // 一张截图太高时（约 16384 像素以上），浏览器从那里起重画页首，所以整页分成几张
    const pageHeight = Math.min(probed.page.height, 120000);
    const pieces = Math.max(1, Math.ceil(pageHeight / 12000));
    for (let i = 0; i < pieces; i++) {
      const y = i * 12000;
      const file = path.join(dir, `${o.lesson}-${o.width}-${o.theme}${pieces > 1 ? `-第${i + 1}张` : ''}.png`);
      await shoot(file, { x: 0, y, width: probed.page.viewportWidth, height: Math.min(12000, pageHeight - y) });
    }
    let n = 0;
    for (const issue of all) {
      if (!issue.rect || n >= 60) continue;
      n++;
      const pad = 24;
      const x = Math.max(0, issue.rect.x - pad);
      const y = Math.max(0, issue.rect.y - pad);
      const rect = { x, y, width: Math.max(40, Math.min(probed.page.contentWidth - x, issue.rect.width + 2 * pad)), height: Math.max(30, Math.min(probed.page.height - y, issue.rect.height + 2 * pad, 4000)) };
      const file = path.join(dir, `${o.lesson}-${String(n).padStart(2, '0')}-${issue.kind}.png`);
      await shoot(file, rect);
      issue.shot = path.basename(file);
    }
  }

  const errors = all.filter((i) => i.severity === 'error').length;
  return {
    lesson: o.lesson,
    url,
    width: o.width,
    theme: o.theme,
    seconds: (Date.now() - t0) / 1000,
    page: probed.page,
    problems: ready.problems ?? 0,
    clicks: expanded.clicks,
    svgs: probed.svgs,
    issues: all.map(({ rect, ...rest }) => ({ ...rest, ...(o.json && rect ? { rect: roundRect(rect) } : {}) })),
    errors,
    hints: all.length - errors,
    shots,
  };
}

function roundRect(r: Rect): Rect {
  return { x: Math.round(r.x), y: Math.round(r.y), width: Math.round(r.width), height: Math.round(r.height) };
}

/** 仓库的 progress/ 有没有被动过（git status --short progress/）。 */
function progressStatus(): string {
  const r = spawnSync('git', ['status', '--short', 'progress/'], { cwd: root, encoding: 'utf8' });
  return (r.stdout ?? '').trim();
}

async function main(): Promise<number> {
  let o: PageCheckOptions;
  try {
    o = parseArgs(process.argv.slice(2));
  } catch (e) {
    process.stderr.write(`${(e as Error).message}\n\n${USAGE}\n`);
    return 2;
  }
  const log = (s: string): void => void process.stderr.write(s + '\n');
  const before = progressStatus();
  let code = 0;
  let result: PageCheckResult | null = null;
  let failure: string | null = null;
  try {
    result = await check(o, log);
    code = result.errors ? 1 : 0;
  } catch (e) {
    failure = e instanceof ToolError ? e.message : `出错了：${(e as Error).stack ?? String(e)}`;
    code = 2;
  } finally {
    await cleanup();
  }

  const after = progressStatus();
  const progressNote = after
    ? `\n!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!\n!!! 仓库的 progress/ 不干净（git status --short progress/）：\n${after}\n!!! ${after === before ? '运行前就是这样，不是这次检查写的' : '这次检查期间变了！'}\n!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!\n`
    : '';
  if (after && after !== before) code = 2;

  if (o.json) {
    process.stdout.write(JSON.stringify({ ok: code === 0, exitCode: code, error: failure, progressDirty: after || null, result }, null, 2) + '\n');
  } else if (result) {
    process.stdout.write(formatText(result) + '\n');
  }
  if (failure) process.stderr.write(`✗ ${failure}\n`);
  if (progressNote) process.stderr.write(progressNote);
  return code;
}

process.exitCode = await main();
