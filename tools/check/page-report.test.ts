import { describe, expect, it } from 'vitest';
import { countByKind, formatText, parseArgs, type PageCheckResult } from './page-report.ts';

describe('parseArgs', () => {
  it('默认 768 宽、亮色', () => {
    expect(parseArgs(['math.topology.homotopy'])).toEqual({
      lesson: 'math.topology.homotopy', width: 768, theme: 'light', shots: null, json: false, build: false, staleOk: false,
    });
  });

  it('认各个选项', () => {
    const o = parseArgs(['--width', '1024', 'math.topology.homotopy', '--theme', 'dark', '--shots', 'out', '--json', '--build', '--stale-ok']);
    expect(o).toMatchObject({ width: 1024, theme: 'dark', shots: 'out', json: true, build: true, staleOk: true });
  });

  it('不对的参数报错', () => {
    expect(() => parseArgs([])).toThrow('小节 id');
    expect(() => parseArgs(['homotopy'])).toThrow('不像小节 id');
    expect(() => parseArgs(['math.topology.homotopy', '--theme', 'blue'])).toThrow('light 或 dark');
    expect(() => parseArgs(['math.topology.homotopy', '--width'])).toThrow('要跟一个值');
    expect(() => parseArgs(['math.topology.homotopy', '--wide'])).toThrow('不认识');
    expect(() => parseArgs(['math.a.b', 'math.a.c'])).toThrow('只能给一个');
  });
});

function result(issues: PageCheckResult['issues']): PageCheckResult {
  const errors = issues.filter((i) => i.severity === 'error').length;
  return {
    lesson: 'math.topology.homotopy', url: 'http://127.0.0.1:1/lesson/math.topology.homotopy', width: 768, theme: 'light', seconds: 3.21,
    page: { viewportWidth: 768, contentWidth: 768, height: 9000, theme: 'light', inlineMath: 10, displayMath: 2, anims: 1, canvases: 1, hints: 24, solutions: 4 },
    problems: 8, clicks: 32,
    svgs: [{ name: '第 1 张 SVG', texts: 5, shapes: 3, out: 0, overlap: 0, onLine: 1 }],
    issues, errors, hints: issues.length - errors, shots: [],
  };
}

describe('formatText', () => {
  it('没毛病时简短', () => {
    const text = formatText(result([]));
    expect(text).toContain('math.topology.homotopy · 768 宽 · 亮色 · 3.2 秒');
    expect(text).toContain('KaTeX 报错 0');
    expect(text.split('\n').at(-1)).toBe('没有毛病');
  });

  it('列出每一处，提示不算毛病', () => {
    const r = result([
      { kind: 'inline-break', severity: 'error', where: '讲解 · 第 3 段', detail: 'a+b=c' },
      { kind: 'svg-text-line', severity: 'hint', where: '几何图像 · 第 1 段', detail: '文字「x」压在 <line> 的线上' },
    ]);
    const text = formatText(r);
    expect(text).toContain('✗ 行内公式断行 · 讲解 · 第 3 段：a+b=c');
    expect(text).toContain('△ SVG 文字压线');
    expect(text).toContain('行内公式断行 1');
    expect(text.split('\n').at(-1)).toBe('有 1 处毛病，另有 1 条提示');
    expect(countByKind(r.issues)['svg-text-line']).toBe(0);
  });
});
