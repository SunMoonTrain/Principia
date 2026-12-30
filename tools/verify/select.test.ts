import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { changedScripts } from './select.ts';

const scripts = ['math.a.one.ts', 'math.a.two.ts', 'physics.b.three.ts'];
let root = '';

beforeAll(() => {
  root = fs.mkdtempSync(path.join(os.tmpdir(), 'principia-verify-'));
  const put = (file: string, text: string) => {
    fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
    fs.writeFileSync(path.join(root, file), text);
  };
  put('shared/expr.ts', '');
  put('tools/verify/lib.ts', "import { e } from '../../shared/expr.ts';\n");
  put('tools/verify/math.a._deep.ts', '');
  put('tools/verify/math.a._help.ts', "import { d } from './math.a._deep.ts';\n");
  put('tools/verify/math.a.one.ts', "import type { V } from './lib.ts';\nimport {\n  h,\n} from './math.a._help.ts';\n");
  put('tools/verify/math.a.two.ts', "import type { V } from './lib.ts';\n");
  put('tools/verify/physics.b.three.ts', "import type { V } from './lib.ts';\n");
});
afterAll(() => fs.rmSync(root, { recursive: true, force: true }));

describe('changedScripts', () => {
  it('题目或验算脚本改过的才重算', () => {
    expect(changedScripts(root, scripts, ['content/math/a/two/problems.yaml'])).toEqual(['math.a.two.ts']);
    expect(changedScripts(root, scripts, ['tools/verify/physics.b.three.ts'])).toEqual(['physics.b.three.ts']);
  });
  it('只改讲解、文档的不重算', () => {
    expect(changedScripts(root, scripts, ['content/math/a/two/lesson.md', 'docs/plan.md'])).toEqual([]);
  });
  it('辅助文件改了，直接、间接用到它的都重算', () => {
    expect(changedScripts(root, scripts, ['tools/verify/math.a._help.ts'])).toEqual(['math.a.one.ts']);
    expect(changedScripts(root, scripts, ['tools/verify/math.a._deep.ts'])).toEqual(['math.a.one.ts']);
  });
  it('比对函数或判题用的代码改了，全部重算', () => {
    expect(changedScripts(root, scripts, ['tools/verify/lib.ts'])).toEqual(scripts);
    expect(changedScripts(root, scripts, ['shared/expr.ts'])).toEqual(scripts);
  });
});
