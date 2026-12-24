// 换题以后的进度迁移：题号没变、题换了，换题以前的作答、提示、批改、笔记归进 progress/retired/，新题从空白开始。
// 只按时间分新旧：换题时间以前的归旧档，以后的留下。所以先做了新题再运行、重复运行，都不会弄错。

import fs from 'node:fs';
import path from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { parse } from 'yaml';
import { writeFileAtomic } from '../../compiler/fsutil.ts';
import { serializeProblems, toYaml } from '../../server/store.ts';
import { domainOf } from '../../shared/ids.ts';
import type { ProblemProgress } from '../../shared/progress.ts';

export interface Swap {
  lesson: string;
  problem: string;
  /** 换题并进内容的时间（ISO）。 */
  at: string;
}

/** 旧档里的一条：哪一次换题换下来的，和当时的记录。 */
export interface Retired {
  swappedAt: string;
  record: ProblemProgress;
}

type ProblemsFile = Record<string, Record<string, ProblemProgress>>;
type RetiredFile = Record<string, Record<string, Retired[]>>;

const RETIRED_HEADER = '# 换掉的旧题的作答记录：题换了，记录归到这里，网站不读。由 npm run migrate 写入。\n';

/** 把一道题的记录按换题时间分成旧的和新的；哪一半没有内容就是 null。 */
export function splitRecord(record: ProblemProgress, at: string): { old: ProblemProgress | null; now: ProblemProgress | null } {
  const cut = Date.parse(at);
  // 没写时间的（手动改过的）算旧的：现在的网站写的每一项都带时间
  const isOld = (time: string | undefined): boolean => time === undefined || !(Date.parse(time) >= cut);
  const old: ProblemProgress = {};
  const now: ProblemProgress = {};
  const side = (time: string | undefined): ProblemProgress => (isOld(time) ? old : now);
  for (const a of record.attempts ?? []) (side(a.at).attempts ??= []).push(a);
  for (const g of record.grades ?? []) (side(g.at).grades ??= []).push(g);
  for (const [level, time] of Object.entries(record.hints ?? {})) (side(time).hints ??= {})[Number(level) as 1 | 2 | 3] = time;
  if (record.unsure !== undefined || record.unsureAt !== undefined) Object.assign(side(record.unsureAt), { unsure: record.unsure, unsureAt: record.unsureAt });
  if (record.reviewDismissedAt !== undefined) side(record.reviewDismissedAt).reviewDismissedAt = record.reviewDismissedAt;
  if (record.status !== undefined || record.statusAt !== undefined) Object.assign(side(record.statusAt), { status: record.status, statusAt: record.statusAt });
  return { old: Object.keys(old).length ? old : null, now: Object.keys(now).length ? now : null };
}

export interface MigrateResult {
  /** 归进旧档的题，如 math.analysis.completeness p1。 */
  moved: string[];
  /** 移走的笔记文件（相对 progress/）。 */
  notes: string[];
}

function readYaml<T>(file: string): T | null {
  return fs.existsSync(file) ? ((parse(fs.readFileSync(file, 'utf8')) ?? {}) as T) : null;
}

/** 执行迁移；apply 为 false 时只算不写。 */
export async function migrate(dir: string, swaps: Swap[], apply: boolean): Promise<MigrateResult> {
  const result: MigrateResult = { moved: [], notes: [] };
  const ordered = [...swaps].sort((a, b) => Date.parse(a.at) - Date.parse(b.at));
  const retiredFile = path.join(dir, 'retired', 'problems.yaml');
  const retired = readYaml<RetiredFile>(retiredFile) ?? {};
  const files = new Map<string, ProblemsFile>();
  for (const { lesson, problem, at } of ordered) {
    const domain = domainOf(lesson);
    const file = path.join(dir, 'problems', `${domain}.yaml`);
    const problems = files.get(domain) ?? readYaml<ProblemsFile>(file);
    const record = problems?.[lesson]?.[problem];
    if (!problems || !record) continue;
    const { old, now } = splitRecord(record, at);
    if (!old) continue;
    const list = ((retired[lesson] ??= {})[problem] ??= []);
    // 上次写完旧档就中断了的话，同一份已经在里面，不重复添
    const entry: Retired = JSON.parse(JSON.stringify({ swappedAt: at, record: old }));
    if (!list.some((r) => isDeepStrictEqual(JSON.parse(JSON.stringify(r)), entry))) list.push(entry);
    if (now) problems[lesson][problem] = now;
    else delete problems[lesson][problem];
    if (!Object.keys(problems[lesson]).length) delete problems[lesson];
    files.set(domain, problems);
    result.moved.push(`${lesson} ${problem}`);
  }
  // 笔记文件里没有时间，看文件的修改时间
  const moves: [string, string][] = [];
  for (const { lesson, problem, at } of ordered) {
    const from = path.join(dir, 'notes', lesson);
    if (!fs.existsSync(from)) continue;
    for (const name of fs.readdirSync(from)) {
      if (name !== `${problem}.md` && !name.startsWith(`${problem}.conflict-`)) continue;
      const source = path.join(from, name);
      if (fs.statSync(source).mtimeMs >= Date.parse(at) || moves.some(([s]) => s === source)) continue;
      const day = at.slice(0, 10).replaceAll('-', '');
      moves.push([source, path.join(dir, 'retired', 'notes', lesson, name.replace(/\.md$/, `.before-${day}.md`))]);
      result.notes.push(path.relative(dir, source).split(path.sep).join('/'));
    }
  }
  if (!apply) return result;
  // 先写旧档，再从原处去掉：中断了最多是两边都有，不会两边都没有
  if (result.moved.length) await writeFileAtomic(retiredFile, RETIRED_HEADER + toYaml(retired));
  for (const [domain, problems] of files) await writeFileAtomic(path.join(dir, 'problems', `${domain}.yaml`), serializeProblems(domain, problems));
  for (const [source, target] of moves) {
    if (fs.existsSync(target)) throw new Error(`旧档里已经有 ${target}，没有覆盖；先看看两份是不是同一份`);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.renameSync(source, target);
    if (!fs.readdirSync(path.dirname(source)).length) fs.rmdirSync(path.dirname(source));
  }
  return result;
}
