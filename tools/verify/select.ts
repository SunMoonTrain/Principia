// 挑出要重算的小节：题目、验算脚本、脚本用到的代码，改了哪一样都算；只改讲解的不算。

import fs from 'node:fs';
import path from 'node:path';

/** 一个文件沿相对路径的 import 用到的全部文件，连它自己；写成相对仓库根的路径，用正斜杠。 */
function filesUsedBy(root: string, file: string, cache: Map<string, Set<string>>): Set<string> {
  const known = cache.get(file);
  if (known) return known;
  const used = new Set([file]);
  cache.set(file, used);
  const text = fs.readFileSync(path.join(root, file), 'utf8');
  for (const [, target] of text.matchAll(/(?:from|import)\s+'(\.[^']+)'/g)) {
    const next = path.posix.join(path.posix.dirname(file), target);
    if (fs.existsSync(path.join(root, next))) for (const f of filesUsedBy(root, next, cache)) used.add(f);
  }
  return used;
}

/** scripts 是 tools/verify/ 下的脚本文件名；changed 是改过的文件，相对仓库根，用正斜杠。 */
export function changedScripts(root: string, scripts: string[], changed: string[]): string[] {
  const touched = new Set(changed);
  const hit = (files: Iterable<string>) => [...files].some((f) => touched.has(f));
  const cache = new Map<string, Set<string>>();
  // 比对函数和它用到的代码，每一节都要过它
  if (hit(filesUsedBy(root, 'tools/verify/lib.ts', cache))) return scripts;
  return scripts.filter((script) => {
    const problems = `content/${script.slice(0, -'.ts'.length).split('.').join('/')}/problems.yaml`;
    return touched.has(problems) || hit(filesUsedBy(root, `tools/verify/${script}`, cache));
  });
}
