// 证明块 :::proof：整个证明包进 x-proof；完整的证明末尾有结束方框，只给思路的没有。

import type { Element, ElementContent } from 'hast';
import { describe, expect, it } from 'vitest';
import { Diagnostics } from './diagnostics.ts';
import { parseFragment, renderField, transformBody } from './markdown.ts';

function compile(src: string) {
  const diags = new Diagnostics();
  const rich = renderField({ value: src, line: 1, contentLine: 1 }, { file: 'lesson.md', macros: {}, diags, refs: { lessons: [], terms: [] } }, 'rich');
  const blocks = rich.children.filter((c): c is Element => c.type === 'element');
  return { diags, blocks };
}

const isEl = (n: ElementContent | undefined, tag: string): n is Element => n?.type === 'element' && n.tagName === tag;
const classOf = (n: Element): string[] => (n.properties.className as string[] | undefined) ?? [];
const elements = (n: Element): Element[] => n.children.filter((c): c is Element => c.type === 'element');
const isQed = (n: ElementContent | undefined): boolean => isEl(n, 'span') && classOf(n).includes('qed');

describe('证明块 :::proof', () => {
  it('一段的证明：包进 x-proof，方框跟在这一段末尾', () => {
    const { diags, blocks } = compile(':::proof\n**证明**：由定义，$a=b$。所以结论成立。\n:::');
    expect(diags.items).toEqual([]);
    expect(blocks).toHaveLength(1);
    expect(blocks[0].tagName).toBe('x-proof');
    expect(blocks[0].properties.dataKind).toBe('proof');
    const paras = elements(blocks[0]);
    expect(paras.map((p) => p.tagName)).toEqual(['p']);
    const qed = paras[0].children.at(-1);
    expect(isQed(qed)).toBe(true);
    // 方框是 KaTeX 排的 \square
    const math = (qed as Element).children[0];
    expect(isEl(math, 'x-math')).toBe(true);
    expect(String((math as Element).properties.dataHtml)).toContain('\\square');
  });

  it('几块的证明：段落、行间公式都在同一个框里，方框只在最后', () => {
    const { diags, blocks } = compile(':::proof\n**证明**：先算左边：\n\n$$\na=b\n$$\n\n再由上式，结论成立。\n:::\n\n为什么有用：后面要用。');
    expect(diags.items).toEqual([]);
    expect(blocks.map((b) => b.tagName)).toEqual(['x-proof', 'p']);
    const inner = elements(blocks[0]);
    expect(inner.map((b) => b.tagName)).toEqual(['p', 'x-math', 'p']);
    expect(isQed(inner[0].children.at(-1))).toBe(false);
    expect(isQed(inner[2].children.at(-1))).toBe(true);
  });

  it('证明以行间公式结束：方框另起一行', () => {
    const { diags, blocks } = compile(':::proof\n**证明**：直接算：\n\n$$\na=b\n$$\n:::');
    expect(diags.items).toEqual([]);
    const inner = elements(blocks[0]);
    expect(inner.map((b) => b.tagName)).toEqual(['p', 'x-math', 'p']);
    expect(classOf(inner[2])).toContain('qed-line');
    expect(isQed(inner[2].children[0])).toBe(true);
  });

  it('只给证明思路：照样框起来，不加方框', () => {
    const { diags, blocks } = compile(':::proof\n**证明思路**：对 $n$ 归纳，细节见第 5 题。\n:::');
    expect(diags.items).toEqual([]);
    expect(blocks[0].properties.dataKind).toBe('sketch');
    expect(JSON.stringify(blocks[0])).not.toContain('qed');
  });

  it('第一段不是以「证明」开头：报错', () => {
    const { diags } = compile(':::proof\n由定义，结论成立。\n:::');
    expect(diags.errors.map((d) => d.message)).toEqual(['证明块的第一段要以 **证明** 或 **证明思路** 开头']);
  });

  it('证明块不带属性', () => {
    const { diags } = compile(':::proof{id="x"}\n**证明**：显然。\n:::');
    expect(diags.errors.map((d) => d.message)).toEqual(['证明块不带属性，多了 id']);
  });

  it('正文里没包进证明块的证明段报错；包了的、题目文字里的不报', () => {
    const body = (src: string) => {
      const diags = new Diagnostics();
      transformBody(parseFragment(src), { file: 'lesson.md', lineOffset: 0, macros: {}, diags, refs: { lessons: [], terms: [] } });
      return diags.errors.map((d) => `${d.line}: ${d.message}`);
    };
    expect(body('定理的陈述。\n\n**证明**：显然。')).toEqual(['3: 证明要用 :::proof 和 ::: 包起来（各占一行，包住整个证明）']);
    expect(body('**证明思路**：对 $n$ 归纳。')).toHaveLength(1);
    expect(body(':::proof\n**证明**：显然。\n:::')).toEqual([]);
    expect(body('这条**证明**很短。')).toEqual([]);
    expect(compile('**证明**：显然。').diags.items).toEqual([]);
  });

  it('只能写一段文字的字段里不能用', () => {
    const diags = new Diagnostics();
    renderField({ value: ':::proof\n**证明**：显然。\n:::', line: 1, contentLine: 1 }, { file: 'lesson.md', macros: {}, diags, refs: { lessons: [], terms: [] } }, 'plain');
    expect(diags.errors.length).toBeGreaterThan(0);
  });
});
