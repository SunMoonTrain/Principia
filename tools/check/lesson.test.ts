import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { checkLength, checkLesson, checkSentences, parseBody, parseProblems, ruleLength, splitSentences, topLevelRelation, MATH } from './lesson-lib.ts';

// 用测试自己摆的一小段假小节，不用仓库里的真实内容：真实内容每一批都在改。

const LESSON = String.raw`---
id: math.analysis.alpha
title: |
  假小节
goal: |
  测数数的工具。
prerequisites: []
minutes: 1
summary: |
  这是一句话总结。
status: written
---

## 这一节要回答的问题

为什么要数字？

## 讲解

### 上界

数集$A$有上界，叫作:term[有界]{id="math.analysis.bounded"}（bounded）。见[完备性](lesson:math.analysis.beta)一节。

::anchor{id="def-sup"}
设$A$是非空集合，$a$、$b$、$c$、$d$都在$A$里，就说它很长很长很长很长很长很长很长很长很长很长很长。

$$x^2+y^2=1$$

这一句有四个公式$a$、$b$、$c$和$d$；分号后面还有话。第二句。第三句。第四句。第五句。

## 几何图像

![替代文字里的汉字不数](pic.svg)

图里看什么。

## 例题

**为什么想到这么做**：abc 12 算 1 个字。

:::anim{name="FunctionPlot"}
label: 动画参数不数
:::

## 常见误区

- 列表项一句；
- 列表项二句。
`;

const PROBLEMS = String.raw`- id: p1
  tier: easy
  statement: |
    求$\sup A$。这一句题干写得很长很长很长很长很长很长很长很长很长很长很长很长很长很长很长很长很长很长很长很长。
  answer:
    type: number
    value: 1
  hints:
    - |
      提示一。
    - |
      提示二。
    - |
      提示三。
  solution: |
    解答。
`;

describe('数汉字', () => {
  it('按部分数，只数汉字：公式、链接地址、术语 id、图片替代文字、动画参数、二级标题不数，三级标题和链接文字数', () => {
    const body = parseBody(LESSON.replace(/\r\n/g, '\n'), 'math');
    const han = Object.fromEntries(body.sections.map((s) => [s.title, s.han]));
    expect(han['这一节要回答的问题']).toBe(6); // 为什么要数字
    // 讲解：上界 2；数集有上界叫作有界 9；见完备性一节 6；定义段 34；第二段 28
    expect(han['讲解']).toBe(2 + 9 + 6 + 34 + 28);
    expect(han['几何图像']).toBe(5); // 图里看什么
    expect(han['例题']).toBe(11); // 为什么想到这么做 8 + 算个字 3
    const length = checkLength('math.analysis.alpha', body, 1);
    expect((length.data as { counted: number }).counted).toBe(79 + 11);
    expect((length.data as { expected: number }).expected).toBe(2);
    expect(length.level).toBe('error'); // 文件头写的是 1
    // 物理的尺子是全节
    expect((checkLength('physics.optics.alpha', body, 2).data as { counted: number }).counted).toBe(6 + 79 + 5 + 11 + 10);
  });
});

describe('句长和公式', () => {
  it('字数规则：汉字、标点各 1，连续的字母数字算 1，公式算 1，空格不算', () => {
    expect(ruleLength(Array.from(`abc 12 算${MATH}，`))).toBe(5);
  });

  it('按「。！？」断句，公式里的标点不断；正式陈述（锚点后的段落）单独标出；数行内公式和分号', () => {
    const body = parseBody(LESSON.replace(/\r\n/g, '\n'), 'math');
    const def = body.paras.find((p) => p.formal)!;
    const [s] = splitSentences(def);
    expect(s.formal).toBe(true);
    expect(s.formulas).toBe(6);
    expect(s.line).toBe(25);
    expect(s.length).toBeGreaterThan(40);
    const five = body.paras.find((p) => p.flat.show(0, p.flat.length).startsWith('这一句有四个公式'))!;
    const ss = splitSentences(five);
    expect(ss).toHaveLength(5);
    expect(ss[0].formulas).toBe(4);
    expect(ss[0].semicolon).toBe(true);
    const items = checkSentences(body.paras);
    const formulas = items.find((i) => i.key === 'formulas')!;
    expect(formulas.findings.filter((f) => f.level === 'error')).toHaveLength(1); // 正式陈述豁免
    expect(items.find((i) => i.key === 'paragraphs')!.findings).toHaveLength(1); // 五句的那一段
    // 列表项末尾的分号不算串句
    expect(items.find((i) => i.key === 'semicolons')!.findings.filter((f) => f.level === 'error')).toHaveLength(1);
  });

  it('题目文字的行号是 problems.yaml 里的行号，长句另成一组', () => {
    const p = parseProblems(PROBLEMS, 'problems.yaml', 100);
    const statement = p.paras.find((x) => x.where === 'p1 题干')!;
    const ss = splitSentences(statement);
    expect(ss.map((s) => s.line)).toEqual([4, 4]);
    expect(ss[1].length).toBeGreaterThan(40);
    const len = checkSentences(p.paras).find((i) => i.key === 'sentence-length')!;
    expect((len.data as Record<string, { sentences: number; long: number }>).problem).toEqual({ sentences: 6, long: 1, formal: 0, share: 1 / 6 });
    expect(len.level).toBe('error'); // 1/6 超过 5%
  });

  it('最外层的关系符号才断行，包了花括号的不算', () => {
    expect(topLevelRelation('x\\in A')).toBe(true);
    expect(topLevelRelation('{x\\in A}')).toBe(false);
    expect(topLevelRelation('\\{x:x>0\\}')).toBe(true);
    expect(topLevelRelation('\\frac{a}{b}+\\infty')).toBe(false);
  });
});

let roots: string[] = [];
afterEach(() => {
  for (const r of roots) fs.rmSync(r, { recursive: true, force: true });
  roots = [];
});

describe('整节检查', () => {
  it('术语：漏标、重复标、不存在的 id、没括注英文都报出来；不崩', () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'principia-check-'));
    roots.push(root);
    const dir = path.join(root, 'content', 'math', 'analysis');
    fs.mkdirSync(path.join(dir, 'alpha'), { recursive: true });
    fs.writeFileSync(path.join(root, 'package.json'), '{}');
    fs.writeFileSync(
      path.join(dir, '_domain.yaml'),
      [
        'id: math.analysis',
        'title: |',
        '  数学分析',
        'proofPolicy: full',
        'glossary:',
        '  - id: math.analysis.supremum',
        '    zh: |',
        '      上确界',
        '    en: |',
        '      supremum',
        '    brief: |',
        '      最小上界。',
        '    definedIn: math.analysis.alpha',
        '    anchor: def-sup',
        '',
      ].join('\n'),
    );
    const lesson = LESSON.replace('### 上界\n', '### 上界\n\n上确界是什么？:term[上确界]{id="math.analysis.supremum"}和:term[上确界]{id="math.analysis.supremum"}。\n');
    fs.writeFileSync(path.join(dir, 'alpha', 'lesson.md'), lesson);
    fs.writeFileSync(path.join(dir, 'alpha', 'problems.yaml'), PROBLEMS);
    const r = checkLesson(root, 'math.analysis.alpha');
    const terms = r.items.find((i) => i.key === 'terms')!;
    const messages = terms.findings.map((f) => f.message).join('\n');
    expect(messages).toContain('标记前有没标的「上确界」');
    expect(messages).toContain('标了第二次');
    expect(messages).toContain('不存在的术语 id「math.analysis.bounded」');
    expect(messages).toContain('没括注英文');
    expect(r.errorCount).toBeGreaterThan(0);
  });
});
