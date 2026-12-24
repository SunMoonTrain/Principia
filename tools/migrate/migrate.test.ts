import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { ProgressStore } from '../../server/store.ts';
import { migrate, splitRecord, type Swap } from './lib.ts';

const L = 'math.analysis.completeness';
const AT = '2026-12-25T00:00:00.000Z';
const before = '2026-12-20T08:00:00.000Z';
const after = '2026-12-26T08:00:00.000Z';
const swap: Swap = { lesson: L, problem: 'p1', at: AT };
let dir: string;

beforeEach(() => {
  dir = fs.mkdtempSync(path.join(os.tmpdir(), 'principia-migrate-'));
});
afterEach(() => fs.rmSync(dir, { recursive: true, force: true }));

const write = (rel: string, text: string, mtime?: string): void => {
  const file = path.join(dir, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
  if (mtime) fs.utimesSync(file, new Date(mtime), new Date(mtime));
};
const store = (): ProgressStore => new ProgressStore(dir, path.join(dir, 'issues.yaml'));
const attempt = (id: string, at: string, result: 'correct' | 'wrong' = 'correct') => ({ id, at, input: '1', result });
const seed = async (): Promise<void> => {
  await store().apply([
    { type: 'attempt', lesson: L, problem: 'p1', attempt: attempt('aaaaaaaa', before, 'wrong') },
    { type: 'hint', lesson: L, problem: 'p1', level: 1, at: before },
    { type: 'unsure', lesson: L, problem: 'p1', value: true, at: before },
    { type: 'attempt', lesson: L, problem: 'p2', attempt: attempt('bbbbbbbb', before) },
  ]);
};
const retired = (): unknown => parse(fs.readFileSync(path.join(dir, 'retired', 'problems.yaml'), 'utf8'));
const snapshot = (): Record<string, string> =>
  Object.fromEntries(
    fs
      .readdirSync(dir, { recursive: true, withFileTypes: true })
      .filter((e) => e.isFile())
      .map((e) => path.join(e.parentPath, e.name))
      .sort()
      .map((f) => [path.relative(dir, f), fs.readFileSync(f, 'utf8')]),
  );

describe('splitRecord', () => {
  it('每一项按自己的时间归', () => {
    const { old, now } = splitRecord(
      { attempts: [attempt('a', before), attempt('b', after)], hints: { 1: before, 2: after }, unsure: false, unsureAt: after, status: 'ready', statusAt: before, grades: [{ id: 'g', at: before, result: 'pass' }] },
      AT,
    );
    expect(old).toEqual({ attempts: [attempt('a', before)], hints: { 1: before }, status: 'ready', statusAt: before, grades: [{ id: 'g', at: before, result: 'pass' }] });
    expect(now).toEqual({ attempts: [attempt('b', after)], hints: { 2: after }, unsure: false, unsureAt: after });
  });

  it('只有一边有内容时，另一边是 null', () => {
    expect(splitRecord({ attempts: [attempt('a', before)] }, AT).now).toBeNull();
    expect(splitRecord({ attempts: [attempt('b', after)] }, AT).old).toBeNull();
    // 正好在换题那一刻的算新的
    expect(splitRecord({ attempts: [attempt('c', AT)] }, AT).old).toBeNull();
  });
});

describe('migrate', () => {
  it('旧记录归进旧档，别的题不动', async () => {
    await seed();
    expect((await migrate(dir, [swap], true)).moved).toEqual([`${L} p1`]);
    expect(store().read().problems).toEqual({ [L]: { p2: { attempts: [attempt('bbbbbbbb', before)] } } });
    expect(retired()).toEqual({ [L]: { p1: [{ swappedAt: AT, record: { attempts: [attempt('aaaaaaaa', before, 'wrong')], hints: { 1: before }, unsure: true, unsureAt: before } }] } });
  });

  it('只预览时一个文件也不改', async () => {
    await seed();
    write(`notes/${L}/p1.md`, '旧想法', before);
    const was = snapshot();
    expect(await migrate(dir, [swap], false)).toEqual({ moved: [`${L} p1`], notes: [`notes/${L}/p1.md`] });
    expect(snapshot()).toEqual(was);
  });

  it('运行前已经做过新题：新的作答留下', async () => {
    await seed();
    await store().apply([{ type: 'attempt', lesson: L, problem: 'p1', attempt: attempt('cccccccc', after) }]);
    await migrate(dir, [swap], true);
    expect(store().read().problems[L].p1).toEqual({ attempts: [attempt('cccccccc', after)] });
  });

  it('重复运行没有变化', async () => {
    await seed();
    await migrate(dir, [swap], true);
    const was = snapshot();
    expect(await migrate(dir, [swap], true)).toEqual({ moved: [], notes: [] });
    expect(snapshot()).toEqual(was);
  });

  it('写完旧档就中断：再运行一次，旧档里不重复', async () => {
    await seed();
    const problems = fs.readFileSync(path.join(dir, 'problems', 'math.analysis.yaml'), 'utf8');
    await migrate(dir, [swap], true);
    write('problems/math.analysis.yaml', problems);
    await migrate(dir, [swap], true);
    expect((retired() as Record<string, Record<string, unknown[]>>)[L].p1).toHaveLength(1);
    expect(store().read().problems[L].p1).toBeUndefined();
  });

  it('同一题换过两次：各归各的', async () => {
    await seed();
    await store().apply([{ type: 'attempt', lesson: L, problem: 'p1', attempt: attempt('cccccccc', after) }]);
    const second: Swap = { ...swap, at: '2026-12-30T00:00:00.000Z' };
    await migrate(dir, [second, swap], true);
    expect(store().read().problems[L].p1).toBeUndefined();
    const list = (retired() as Record<string, Record<string, { swappedAt: string }[]>>)[L].p1;
    expect(list.map((r) => r.swappedAt)).toEqual([AT, second.at]);
  });

  it('笔记看修改时间：旧的移走，换题以后写的留下', async () => {
    write(`notes/${L}/p1.md`, '旧想法', before);
    write(`notes/${L}/p1.conflict-20261220-080000.md`, '另一份', before);
    write(`notes/${L}/p2.md`, '别的题', before);
    const { notes } = await migrate(dir, [swap], true);
    expect(notes).toEqual([`notes/${L}/p1.conflict-20261220-080000.md`, `notes/${L}/p1.md`]);
    expect(Object.keys(snapshot()).map((f) => f.split(path.sep).join('/'))).toEqual([
      `notes/${L}/p2.md`,
      `retired/notes/${L}/p1.before-20261225.md`,
      `retired/notes/${L}/p1.conflict-20261220-080000.before-20261225.md`,
    ]);
    write(`notes/${L}/p1.md`, '新想法', after);
    expect((await migrate(dir, [swap], true)).notes).toEqual([]);
  });

  it('没有进度时什么也不做', async () => {
    expect(await migrate(dir, [swap], true)).toEqual({ moved: [], notes: [] });
    expect(snapshot()).toEqual({});
  });
});
