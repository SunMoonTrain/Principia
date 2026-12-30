// 跑 tools/verify/ 下的验算脚本（文件名是小节 id），和 problems.yaml 里的标准答案比对：
//   npm run verify                      全站，合并前跑
//   npm run verify -- <小节 id…>        只跑这几节
//   npm run verify -- --since <提交>    只跑从那个提交到现在（连没提交的）改过题目或验算脚本的
// 有任何一题不一致时退出码为 1。

import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT, runVerification, type Verification } from './lib.ts';
import { changedScripts } from './select.ts';

const dir = path.join(ROOT, 'tools', 'verify');
const all = fs
  .readdirSync(dir)
  .filter((f) => /^[a-z][a-z0-9-]*\.[a-z][a-z0-9-]*\.[a-z][a-z0-9-]*\.ts$/.test(f))
  .sort();

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

function git(...args: string[]): string[] {
  const r = spawnSync('git', ['-c', 'core.quotepath=off', ...args], { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 28 });
  if (r.status !== 0) fail(`git ${args[0]} 没跑成：${r.stderr || r.error?.message}`);
  return r.stdout.split('\n').filter(Boolean);
}

function pick(args: string[]): string[] {
  if (args.length === 0) return all;
  if (args[0] === '--since') {
    if (args.length !== 2) fail('用法：npm run verify -- --since <提交>');
    const changed = [
      ...git('diff', '--name-only', args[1], '--', 'content', 'tools', 'shared', 'packages'),
      ...git('ls-files', '--others', '--exclude-standard', '--', 'content', 'tools', 'shared', 'packages'),
    ];
    return changedScripts(ROOT, all, changed);
  }
  const unknown = args.filter((id) => !all.includes(`${id}.ts`));
  if (unknown.length) fail(`没有这几节的验算脚本：${unknown.join('、')}`);
  return all.filter((f) => args.includes(f.slice(0, -'.ts'.length)));
}

const scripts = pick(process.argv.slice(2));
if (scripts.length === 0) {
  console.log('没有改过的题目，不用重算');
  process.exit(0);
}
let ok = true;
for (const file of scripts) {
  const mod = (await import(pathToFileURL(path.join(dir, file)).href)) as { verification: Verification };
  if (!runVerification(mod.verification)) ok = false;
}
const scope = scripts.length === all.length ? '全站' : `全站 ${all.length} 节里挑出的`;
console.log(ok ? `\n全部一致（${scope} ${scripts.length} 个小节）` : '\n有不一致的题目，见上面的 ✗');
process.exitCode = ok ? 0 : 1;
