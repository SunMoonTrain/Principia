// tools/check/page.ts 的参数解析和输出格式（单独放一个文件，好写测试）。

export interface PageCheckOptions {
  lesson: string;
  width: number;
  theme: 'light' | 'dark';
  shots: string | null;
  json: boolean;
  build: boolean;
  staleOk: boolean;
}

export type Severity = 'error' | 'hint';

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Issue {
  kind: string;
  severity: Severity;
  where: string;
  detail: string;
  rect?: Rect;
  shot?: string;
}

export interface SvgSummary {
  name: string;
  texts: number;
  shapes: number;
  out: number;
  overlap: number;
  onLine: number;
}

export interface PageCheckResult {
  lesson: string;
  url: string;
  width: number;
  theme: 'light' | 'dark';
  seconds: number;
  page: {
    viewportWidth: number; contentWidth: number; height: number; theme: string;
    inlineMath: number; displayMath: number; anims: number; canvases: number; hints: number; solutions: number;
  };
  problems: number;
  clicks: number;
  svgs: SvgSummary[];
  issues: Issue[];
  errors: number;
  hints: number;
  shots: string[];
}

export const USAGE = `用法：tsx tools/check/page.ts <小节 id> [--width 768] [--theme light|dark] [--shots <目录>] [--json] [--build] [--stale-ok]
  在无头 Edge/Chrome 里把这一节在窄屏下看一遍（点开全部提示和解答），报出排版毛病。
  --build     先跑 npm run build
  --stale-ok  dist/ 比内容旧也照样查
  退出码：0 没毛病，1 有毛病，2 工具本身出错`;

export function parseArgs(argv: string[]): PageCheckOptions {
  const o: PageCheckOptions = { lesson: '', width: 768, theme: 'light', shots: null, json: false, build: false, staleOk: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const value = (): string => {
      const v = argv[++i];
      if (v === undefined || v.startsWith('--')) throw new Error(`${a} 后面要跟一个值`);
      return v;
    };
    if (a === '--width') {
      o.width = Number(value());
      if (!Number.isInteger(o.width) || o.width < 200 || o.width > 4000) throw new Error('--width 要是 200 到 4000 的整数');
    } else if (a === '--theme') {
      const t = value();
      if (t !== 'light' && t !== 'dark') throw new Error('--theme 只能是 light 或 dark');
      o.theme = t;
    } else if (a === '--shots') o.shots = value();
    else if (a === '--json') o.json = true;
    else if (a === '--build') o.build = true;
    else if (a === '--stale-ok') o.staleOk = true;
    else if (a.startsWith('--')) throw new Error(`不认识的选项 ${a}`);
    else if (o.lesson) throw new Error(`只能给一个小节 id（多了「${a}」）`);
    else o.lesson = a;
  }
  if (!o.lesson) throw new Error('要给一个小节 id');
  if (!/^[a-z][a-z0-9-]*\.[a-z][a-z0-9-]*\.[a-z][a-z0-9-]*$/.test(o.lesson)) throw new Error(`「${o.lesson}」不像小节 id（形如 math.topology.homotopy）`);
  return o;
}

export const KIND_LABELS: Record<string, string> = {
  hscroll: '横向滚动',
  'katex-error': 'KaTeX 报错',
  'inline-break': '行内公式断行',
  'display-scroll': '行间公式要拖',
  'scroll-box': '要左右拖',
  overflow: '伸出容器',
  anim: '动画组件',
  figure: '图',
  image: '图片',
  'svg-text-out': 'SVG 文字出界',
  'svg-text-overlap': 'SVG 文字重叠',
  'svg-text-line': 'SVG 文字压线',
  'svg-text-color': 'SVG 文字没写颜色',
  console: '控制台报错',
  network: '资源加载失败',
  expand: '没展开完',
};

/** 按类别数一下毛病（只数 error）。 */
export function countByKind(issues: Issue[]): Record<string, number> {
  const out: Record<string, number> = {};
  for (const k of Object.keys(KIND_LABELS)) out[k] = 0;
  for (const i of issues) if (i.severity === 'error') out[i.kind] = (out[i.kind] ?? 0) + 1;
  return out;
}

export function formatText(r: PageCheckResult): string {
  const c = countByKind(r.issues);
  const lineHints = r.issues.filter((i) => i.kind === 'svg-text-line').length;
  const lines: string[] = [];
  const p = r.page;
  lines.push(`${r.lesson} · ${r.width} 宽 · ${r.theme === 'dark' ? '暗色' : '亮色'} · ${r.seconds.toFixed(1)} 秒 · ${r.problems} 道题点开 ${p.hints} 条提示、${p.solutions} 份解答 · 行内公式 ${p.inlineMath} · 行间公式 ${p.displayMath} · 动画 ${p.anims}`);
  lines.push(
    `横向滚动 ${c.hscroll ? '有' : '无'}（内容 ${r.page.contentWidth} / 视口 ${r.page.viewportWidth}）· KaTeX 报错 ${c['katex-error']} · 行内公式断行 ${c['inline-break']} · 行间公式要拖 ${c['display-scroll']} · 其他要拖 ${c['scroll-box']} · 伸出 ${c.overflow}`,
  );
  const svgTexts = r.svgs.reduce((s, v) => s + v.texts, 0);
  lines.push(
    `图和动画 ${c.anim + c.figure + c.image} · SVG ${r.svgs.length} 张 ${svgTexts} 段文字：出界 ${c['svg-text-out']} · 重叠 ${c['svg-text-overlap']} · 压线（提示）${lineHints} · 控制台报错 ${c.console} · 加载失败 ${c.network}${c.expand ? ` · 没展开完 ${c.expand}` : ''}`,
  );
  for (const i of r.issues) {
    lines.push(`${i.severity === 'error' ? '✗' : '△'} ${KIND_LABELS[i.kind] ?? i.kind} · ${i.where}：${i.detail}${i.shot ? `  [${i.shot}]` : ''}`);
  }
  if (r.shots.length) lines.push(`截图 ${r.shots.length} 张，在 ${shotDir(r.shots[0])}`);
  lines.push(r.errors ? `有 ${r.errors} 处毛病${r.hints ? `，另有 ${r.hints} 条提示` : ''}` : `没有毛病${r.hints ? `（${r.hints} 条提示，自己看一眼）` : ''}`);
  return lines.join('\n');
}

function shotDir(file: string): string {
  return file.replace(/[\\/][^\\/]*$/, '');
}
