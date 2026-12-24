// 写稿、审查一节时要数、要查的东西，一次算完：汉字数和 minutes、句长、每句行内公式、每段句数、分号、
// 关系符号外面的花括号、术语标记和英文括注、文件头和题目的硬规矩、要人对一遍的断言句。
// 口径都照 docs/plan.md：
//   篇幅（汉字数 ÷ 52）——「内容模型」的「一级台阶 = 一个小节」那一段（第 48 行一带）；
//   句长、行内公式、分号——「每节固定结构与写作规范」的「句子和情境」，字数按同一节的「字数规则」；
//   一段不超过 4 句——「排版规范」；花括号——「排版规范」第一条；
//   术语——「术语规范」（每块第一次出现要标、别标第二次、每节第一次出现括注英文、规矩 C）；
//   题目——「内容模型」的 problems.yaml 和「题目与判题」（8 道、档次、3 条提示、容差、选项字母）；
//   断言句——「题目与判题」里「都」「任何」「只有」「一定」「总是」那几段。
// 解析全用 compiler/ 现成的：lesson.md 用 parseLessonMarkdown（remark-math、remark-directive），
// 题目文字用 parseYaml、textAt 取字段和行号，再用 parseFragment 解析；字数规则照 compiler/text-rules.ts。

import fs from 'node:fs';
import path from 'node:path';
import { parse as parseYamlValue } from 'yaml';
import { Diagnostics } from '../../compiler/diagnostics.ts';
import { processDomain } from '../../compiler/domain.ts';
import { readText, relPosix } from '../../compiler/fsutil.ts';
import { processLesson, SUMMARY_MAX } from '../../compiler/lesson.ts';
import { parseFragment, parseLessonMarkdown, type MdNode } from '../../compiler/markdown.ts';
import { countChars, PRECISION_RE } from '../../compiler/text-rules.ts';
import { parseYaml, textAt, type YamlFile } from '../../compiler/yaml-text.ts';
import { BRIEF_MAX } from '../../compiler/domain.ts';
import { evaluateValue } from '../../shared/expr.ts';
import { PROBLEM_IDS, TIER_ORDER } from '../../shared/ids.ts';
import { pictureTitle } from '../../shared/lesson-sections.ts';
import { OPTION_LABELS } from '../../shared/problem-text.ts';

// ───────────────────────── 结果的形状 ─────────────────────────

/** error：不合规矩（退出码 1）；review：判断不了，请人看；info：只是提示或列出来供人对一遍。 */
export type Level = 'ok' | 'error' | 'review' | 'info';

export interface Finding {
  level: Exclude<Level, 'ok'>;
  /** 位置：lesson.md 的行号写成「:12」，problems.yaml 的写成「p3 第2级提示 yaml:120」。 */
  where: string;
  message: string;
  /** 给人看的文字里只列位置（条数多、又只是请人对一遍的）；--json 里照样有 message。 */
  brief?: boolean;
}

export interface CheckItem {
  key: string;
  title: string;
  level: Level;
  /** 一行概括。 */
  summary: string;
  findings: Finding[];
  /** 结构化的数，给 --json 用。 */
  data?: unknown;
}

export interface LessonReport {
  id: string;
  root: string;
  status: string;
  ruler: string;
  items: CheckItem[];
  errorCount: number;
}

// ───────────────────────── 拍平的文字 ─────────────────────────

/** 行内公式在拍平的文字里占一个字符。 */
export const MATH = '\uE000';
const HAN_RE = /\p{Script=Han}/u;
const ALNUM_RE = /[\p{Script=Latin}\p{Nd}]/u;
const LATIN_RE = /[A-Za-z]/;

interface Mark {
  id: string;
  label: string;
  start: number;
  end: number;
  line: number;
}

/** 一段（或一个标题、一个表格单元格）拍平以后的文字，每个字符记着行号。 */
export class Flat {
  chars: string[] = [];
  lines: number[] = [];
  /** 这个字符来自行内代码（不数汉字）。 */
  code: boolean[] = [];
  maths: string[] = [];
  /** 第 k 个 MATH 字符在 chars 里的下标。 */
  mathAt: number[] = [];
  marks: Mark[] = [];
  /** 小节链接的文字（只当节名用的「见某节」不算术语出现，一律跳过）。 */
  links: { start: number; end: number }[] = [];

  push(text: string, line: number, code = false): void {
    let l = line;
    for (const ch of text) {
      this.chars.push(ch);
      this.lines.push(l);
      this.code.push(code);
      if (ch === '\n') l++;
    }
  }

  pushMath(tex: string, line: number): void {
    this.mathAt.push(this.chars.length);
    this.chars.push(MATH);
    this.lines.push(line);
    this.code.push(false);
    this.maths.push(tex);
  }

  append(other: Flat, sep = '\n'): void {
    const base = this.chars.length + (this.chars.length ? sep.length : 0);
    if (this.chars.length) this.push(sep, this.lines[this.lines.length - 1] ?? 1);
    this.chars.push(...other.chars);
    this.lines.push(...other.lines);
    this.code.push(...other.code);
    this.maths.push(...other.maths);
    this.mathAt.push(...other.mathAt.map((i) => i + base));
    this.marks.push(...other.marks.map((m) => ({ ...m, start: m.start + base, end: m.end + base })));
    this.links.push(...other.links.map((r) => ({ start: r.start + base, end: r.end + base })));
  }

  get length(): number {
    return this.chars.length;
  }

  han(): number {
    let n = 0;
    this.chars.forEach((ch, i) => {
      if (!this.code[i] && HAN_RE.test(ch)) n++;
    });
    return n;
  }

  /** [start, end) 显示成文字：公式写回 $…$（太长的截断），换行去掉。 */
  show(start: number, end: number, mathMax = 24): string {
    let out = '';
    let k = this.mathAt.findIndex((i) => i >= start);
    for (let i = start; i < end; i++) {
      const ch = this.chars[i];
      if (ch === MATH) {
        const tex = this.maths[k++] ?? '';
        out += `$${tex.length > mathMax ? tex.slice(0, mathMax) + '…' : tex}$`;
      } else if (ch !== '\n') out += ch;
    }
    return out.trim();
  }
}

function startLine(node: MdNode, offset: number): number {
  return (node.position?.start.line ?? 1) + offset;
}

/** 行内节点拍平：公式占一个字符；图片（替代文字）不要；链接留文字、去掉地址；术语标记留显示的文字。 */
export function flattenInline(nodes: MdNode[], flat: Flat, offset: number): void {
  for (const node of nodes) {
    const line = startLine(node, offset);
    switch (node.type) {
      case 'text':
        flat.push(node.value ?? '', line);
        break;
      case 'inlineCode':
        flat.push(node.value ?? '', line, true);
        break;
      case 'inlineMath':
        flat.pushMath(node.value ?? '', line);
        break;
      case 'break':
        flat.push('\n', line);
        break;
      case 'image':
      case 'imageReference':
      case 'html':
      case 'footnoteReference':
        break;
      case 'link': {
        const start = flat.length;
        flattenInline(node.children ?? [], flat, offset);
        if ((node.url ?? '').startsWith('lesson:')) flat.links.push({ start, end: flat.length });
        break;
      }
      case 'textDirective': {
        if (node.name === 'term') {
          const start = flat.length;
          flattenInline(node.children ?? [], flat, offset);
          flat.marks.push({ id: node.attributes?.id ?? '', label: flat.show(start, flat.length), start, end: flat.length, line });
        } else {
          // 「a:b」这类普通冒号会被解析成指令，照编译器的做法还原成文字
          flat.push(`:${node.name ?? ''}`, line);
          flattenInline(node.children ?? [], flat, offset);
        }
        break;
      }
      default:
        flattenInline(node.children ?? [], flat, offset);
    }
  }
}

// ───────────────────────── 段落 ─────────────────────────

export type Group = 'lecture' | 'other' | 'problem' | 'reference';

/** 一个计句子的单位（段落、列表项里的段落），或者只数汉字、查术语的标题和表格单元格。 */
export interface Para {
  kind: 'para' | 'heading' | 'cell';
  flat: Flat;
  /** 紧跟在 ::anchor 后面的那一段：定义、定理卡片里的正式陈述。 */
  formal: boolean;
  /** 所在部分（讲解、例题……）或题目字段（p3 第2级提示）。 */
  where: string;
  group: Group;
  /** 术语的「块」：正文以二级、三级标题为界，题目文字每个字段一块。 */
  block: number;
  /** 段落最后一个字符所在行之后的第一行（不用）。 */
  line: number;
}

interface WalkCtx {
  offset: number;
  where: string;
  group: Group;
  block: () => number;
  newBlock: () => void;
  out: Para[];
}

/** 块级节点：段落是计句子的单位；列表、引用、证明块往里走；行间公式、代码、动画参数、锚点行不要。 */
function walkBlocks(nodes: MdNode[], ctx: WalkCtx): void {
  nodes.forEach((node, i) => {
    const line = startLine(node, ctx.offset);
    switch (node.type) {
      case 'heading': {
        if ((node.depth ?? 0) <= 3) ctx.newBlock();
        const flat = new Flat();
        flattenInline(node.children ?? [], flat, ctx.offset);
        ctx.out.push({ kind: 'heading', flat, formal: false, where: ctx.where, group: ctx.group, block: ctx.block(), line });
        break;
      }
      case 'paragraph': {
        const prev = nodes[i - 1];
        const formal = prev?.type === 'leafDirective' && prev.name === 'anchor';
        const flat = new Flat();
        flattenInline(node.children ?? [], flat, ctx.offset);
        ctx.out.push({ kind: 'para', flat, formal, where: ctx.where, group: ctx.group, block: ctx.block(), line });
        break;
      }
      case 'list':
      case 'listItem':
      case 'blockquote':
        walkBlocks(node.children ?? [], ctx);
        break;
      case 'containerDirective':
        // 证明块里的段落照样算；动画组件的参数不算
        if (node.name === 'proof') walkBlocks(node.children ?? [], ctx);
        break;
      case 'table':
        for (const row of node.children ?? []) {
          for (const cell of row.children ?? []) {
            const flat = new Flat();
            flattenInline(cell.children ?? [], flat, ctx.offset);
            ctx.out.push({ kind: 'cell', flat, formal: false, where: ctx.where, group: ctx.group, block: ctx.block(), line: startLine(cell, ctx.offset) });
          }
        }
        break;
      default:
        break;
    }
  });
}

// ───────────────────────── 句子 ─────────────────────────

const ENDERS = '。！？';
const CLOSERS = '」』）”’';

export interface Sentence {
  text: string;
  line: number;
  /** 字数规则数出的字数。 */
  length: number;
  formulas: number;
  semicolon: boolean;
  formal: boolean;
  where: string;
  group: Group;
}

/** 字数规则（plan.md「字数规则」，和 compiler/text-rules.ts 的 countChars 一样）：
 * 一个中文字或标点算 1，连续的英文字母或数字算 1，一个公式算 1，空格不算。 */
export function ruleLength(chars: string[]): number {
  let n = 0;
  let inRun = false;
  for (const ch of chars) {
    if (ch === MATH) {
      n++;
      inRun = false;
    } else if (/\s/u.test(ch)) inRun = false;
    else if (ALNUM_RE.test(ch)) {
      if (!inRun) n++;
      inRun = true;
    } else {
      inRun = false;
      n++;
    }
  }
  return n;
}

/** 按「。！？」断句，句号后面紧跟的右引号、右括号并进这一句；公式里的标点不算（公式只占一个字符）。 */
export function splitSentences(para: Para): Sentence[] {
  const { flat } = para;
  const out: Sentence[] = [];
  let start = 0;
  const emit = (end: number): void => {
    const chars = flat.chars.slice(start, end);
    const first = chars.findIndex((c) => !/\s/u.test(c));
    if (first >= 0) {
      const body = chars.filter((c) => c !== '\n');
      const trimmed = body.join('').trim();
      // 分号在句子中间才算串句；列表项、段落末尾的分号不算
      const inner = trimmed.replace(/[；;]+[」』）”’\s]*$/u, '');
      out.push({
        text: flat.show(start, end),
        line: flat.lines[start + first],
        length: ruleLength(Array.from(trimmed)),
        formulas: chars.filter((c) => c === MATH).length,
        semicolon: inner.includes('；'),
        formal: para.formal,
        where: para.where,
        group: para.group,
      });
    }
    start = end;
  };
  for (let i = 0; i < flat.length; i++) {
    if (!ENDERS.includes(flat.chars[i])) continue;
    let j = i;
    while (j + 1 < flat.length && (CLOSERS.includes(flat.chars[j + 1]) || ENDERS.includes(flat.chars[j + 1]))) j++;
    emit(j + 1);
    i = j;
  }
  emit(flat.length);
  return out;
}

// ───────────────────────── 读文件 ─────────────────────────

interface GlossaryEntry {
  id: string;
  domain: string;
  zh: string;
  en: string;
  brief: string;
  definedIn: string;
}

interface LessonMeta {
  id: string;
  dir: string;
  status: string;
  prerequisites: string[];
}

function subdirs(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name).sort();
}

function frontmatterOf(file: string): Record<string, unknown> | null {
  const src = readText(file);
  const m = /^---\n([\s\S]*?)\n---(?:\n|$)/.exec(src);
  if (!m) return null;
  try {
    return parseYamlValue(m[1]) as Record<string, unknown>;
  } catch {
    return null;
  }
}

export interface ContentIndex {
  lessons: Map<string, LessonMeta>;
  glossary: GlossaryEntry[];
}

/** 全站的小节文件头（只要状态和前置）和各领域的术语表，查前置链和术语 id 用。 */
export function indexContent(root: string): ContentIndex {
  const content = path.join(root, 'content');
  const lessons = new Map<string, LessonMeta>();
  const glossary: GlossaryEntry[] = [];
  for (const s of subdirs(content)) {
    for (const d of subdirs(path.join(content, s))) {
      const dir = path.join(content, s, d);
      const domainFile = path.join(dir, '_domain.yaml');
      if (!fs.existsSync(domainFile)) continue;
      try {
        const raw = parseYamlValue(readText(domainFile)) as { glossary?: Record<string, string>[] };
        for (const g of raw.glossary ?? []) {
          glossary.push({
            id: String(g.id ?? ''),
            domain: `${s}.${d}`,
            zh: String(g.zh ?? '').trim(),
            en: String(g.en ?? '').trim(),
            brief: String(g.brief ?? ''),
            definedIn: String(g.definedIn ?? ''),
          });
        }
      } catch {
        // 写坏的术语表由 npm run content 报
      }
      for (const l of subdirs(dir)) {
        const file = path.join(dir, l, 'lesson.md');
        if (!fs.existsSync(file)) continue;
        const fm = frontmatterOf(file);
        lessons.set(`${s}.${d}.${l}`, {
          id: `${s}.${d}.${l}`,
          dir: path.join(dir, l),
          status: String(fm?.status ?? ''),
          prerequisites: Array.isArray(fm?.prerequisites) ? (fm.prerequisites as unknown[]).map(String) : [],
        });
      }
    }
  }
  return { lessons, glossary };
}

/** 整条前置链（不含自己）。 */
export function ancestorsOf(id: string, lessons: Map<string, LessonMeta>): Set<string> {
  const seen = new Set<string>();
  const stack = [...(lessons.get(id)?.prerequisites ?? [])];
  while (stack.length) {
    const p = stack.pop()!;
    if (seen.has(p)) continue;
    seen.add(p);
    stack.push(...(lessons.get(p)?.prerequisites ?? []));
  }
  return seen;
}

/** 从 dir 往上找含 content/ 和 package.json 的目录（在 git 工作树里跑时就是那个工作树）。 */
export function findRoot(dir: string): string | null {
  let cur = path.resolve(dir);
  for (;;) {
    if (fs.existsSync(path.join(cur, 'content')) && fs.existsSync(path.join(cur, 'package.json'))) return cur;
    const up = path.dirname(cur);
    if (up === cur) return null;
    cur = up;
  }
}

// ───────────────────────── 正文 ─────────────────────────

export const SECTION_TITLES = ['这一节要回答的问题', '讲解', '几何图像', '例题', '常见误区'];

export interface BodyParse {
  sections: { title: string; line: number; han: number }[];
  paras: Para[];
  headings: { title: string; line: number }[];
}

/** 按二级标题切开正文，每一部分拍平成段落；二级标题本身不数。 */
export function parseBody(source: string, subject: string): BodyParse {
  const root = parseLessonMarkdown(source);
  const nodes = (root.children ?? []).filter((n) => n.type !== 'yaml');
  const titles = SECTION_TITLES.map((t) => (t === '几何图像' ? pictureTitle(subject) : t));
  const sections: BodyParse['sections'] = [];
  const headings: BodyParse['headings'] = [];
  const paras: Para[] = [];
  let block = 0;
  let current: { title: string; nodes: MdNode[]; line: number } | null = null;
  const groups: { title: string; nodes: MdNode[]; line: number }[] = [];
  for (const node of nodes) {
    if (node.type === 'heading' && node.depth === 2) {
      const flat = new Flat();
      flattenInline(node.children ?? [], flat, 0);
      const title = flat.show(0, flat.length);
      headings.push({ title, line: startLine(node, 0) });
      current = { title, nodes: [], line: startLine(node, 0) };
      groups.push(current);
      continue;
    }
    current?.nodes.push(node);
  }
  for (const g of groups) {
    block++;
    const before = paras.length;
    const group: Group = g.title === '讲解' || g.title === '例题' ? 'lecture' : 'other';
    walkBlocks(g.nodes, { offset: 0, where: g.title, group, block: () => block, newBlock: () => block++, out: paras });
    const han = paras.slice(before).reduce((n, p) => n + p.flat.han(), 0);
    if (titles.includes(g.title)) sections.push({ title: g.title, line: g.line, han });
  }
  return { sections, paras, headings };
}

// ───────────────────────── 题目 ─────────────────────────

const HINT_NAMES = ['第1级提示', '第2级提示', '第3级提示'];

export interface ProblemsParse {
  raw: unknown[] | null;
  paras: Para[];
  parseError: string | null;
}

/** 读 problems.yaml：每个文字字段解析成段落，行号是 problems.yaml 里的行号；reference 单独一组。 */
export function parseProblems(src: string, reportFile: string, firstBlock: number): ProblemsParse {
  const diags = new Diagnostics();
  const y = parseYaml(src, reportFile, 0, diags);
  if (!y) return { raw: null, paras: [], parseError: diags.errors[0]?.message ?? 'YAML 写法有误' };
  const raw = y.doc.toJS() as unknown;
  if (!Array.isArray(raw)) return { raw: null, paras: [], parseError: 'problems.yaml 要写成题目列表' };
  const paras: Para[] = [];
  let block = firstBlock;
  const field = (yf: YamlFile, p: PropertyKey[], where: string, group: Group): void => {
    const f = textAt(yf, p, diags);
    if (!f) return;
    block++;
    const tree = parseFragment(f.value);
    walkBlocks(tree.children ?? [], { offset: f.contentLine - 1, where, group, block: () => block, newBlock: () => block++, out: paras });
  };
  raw.forEach((prob, i) => {
    const pid = String((prob as { id?: unknown })?.id ?? `第${i + 1}题`);
    field(y, [i, 'statement'], `${pid} 题干`, 'problem');
    const opts = (prob as { answer?: { options?: unknown } })?.answer?.options;
    if (Array.isArray(opts)) opts.forEach((_, j) => field(y, [i, 'answer', 'options', j], `${pid} 选项${OPTION_LABELS[j] ?? j + 1}`, 'problem'));
    for (let j = 0; j < 3; j++) field(y, [i, 'hints', j], `${pid} ${HINT_NAMES[j]}`, 'problem');
    field(y, [i, 'solution'], `${pid} 解答`, 'problem');
    field(y, [i, 'reference'], `${pid} 参考解答`, 'reference');
  });
  return { raw, paras, parseError: null };
}

// ───────────────────────── 各项检查 ─────────────────────────

function where(p: { where: string; group: Group }, line: number): string {
  return p.group === 'problem' || p.group === 'reference' ? `${p.where} yaml:${line}` : `:${line}`;
}

function excerpt(text: string, n = 16): string {
  const chars = Array.from(text);
  return chars.length > n ? chars.slice(0, n).join('') + '…' : text;
}

function pct(a: number, b: number): string {
  return b ? `${((100 * a) / b).toFixed(1)}%` : '—';
}

function item(key: string, title: string, summary: string, findings: Finding[], data?: unknown): CheckItem {
  const level: Level = findings.some((f) => f.level === 'error')
    ? 'error'
    : findings.some((f) => f.level === 'review')
      ? 'review'
      : findings.length
        ? 'info'
        : 'ok';
  return { key, title, level, summary, findings, data };
}

export const MINUTES_RATE = 52;
export const MINUTES_MAX = 60;

/** 1. 汉字数和 minutes。数学（和计算机）的尺子是讲解加例题，物理是全节。 */
export function checkLength(id: string, body: BodyParse, minutes: number | null): CheckItem {
  const subject = id.split('.')[0];
  const han = Object.fromEntries(body.sections.map((s) => [s.title, s.han]));
  const whole = subject === 'physics';
  const counted = whole ? body.sections.reduce((n, s) => n + s.han, 0) : (han['讲解'] ?? 0) + (han['例题'] ?? 0);
  const expected = Math.ceil(counted / MINUTES_RATE);
  const findings: Finding[] = [];
  if (minutes === null) findings.push({ level: 'error', where: '文件头', message: '没写 minutes' });
  else if (minutes !== expected) {
    findings.push({ level: 'error', where: '文件头', message: `minutes 写的是 ${minutes}，${counted} 字 ÷ ${MINUTES_RATE} 向上取整是 ${expected}` });
  }
  if (expected > MINUTES_MAX) findings.push({ level: 'error', where: '篇幅', message: `${expected} 分钟超过 ${MINUTES_MAX}（${MINUTES_RATE * MINUTES_MAX} 字），要压缩或拆` });
  const k = Math.round(counted / MINUTES_RATE);
  const d = counted - k * MINUTES_RATE;
  if (k > 0 && Math.abs(d) <= 10) {
    findings.push({
      level: 'info',
      where: '篇幅',
      message: `${counted} 字离 ${MINUTES_RATE}×${k}=${k * MINUTES_RATE} ${d === 0 ? '正好落在分界上' : `只差 ${Math.abs(d)} 字`}，改几句措辞 minutes 就可能变`,
    });
  }
  const parts = body.sections.map((s) => `${s.title === '这一节要回答的问题' ? '问题' : s.title === '常见误区' ? '误区' : s.title} ${s.han}`).join('、');
  const ruler = whole ? '全节' : '讲解加例题';
  const summary = `${ruler} ${counted} 字 → ${expected} 分钟，文件头 ${minutes ?? '没写'}（${parts}）`;
  return item('length', '篇幅', summary, findings, { ruler, counted, expected, minutes, sections: han });
}

export const SENTENCE_MAX = 40;
const DEFINITION_RE = /就说|叫作|叫做|称为|称作|记作|定义为/;

/** 2、3. 句长、每句行内公式、每段句数、分号。 */
export function checkSentences(paras: Para[]): CheckItem[] {
  const sentences = new Map<Para, Sentence[]>();
  for (const p of paras) if (p.kind === 'para') sentences.set(p, splitSentences(p));
  const all = [...sentences.values()].flat();
  const groups: { group: Group; name: string; limit: number | null }[] = [
    { group: 'lecture', name: '讲解加例题', limit: 0.1 },
    { group: 'problem', name: '题目文字', limit: 0.05 },
    { group: 'other', name: '问题、几何图像、误区', limit: null },
    { group: 'reference', name: '参考解答（不显示，不计）', limit: null },
  ];
  const lenFindings: Finding[] = [];
  const summaries: string[] = [];
  const data: Record<string, unknown> = {};
  for (const g of groups) {
    const ss = all.filter((s) => s.group === g.group);
    if (!ss.length) continue;
    const long = ss.filter((s) => s.length > SENTENCE_MAX);
    const formal = long.filter((s) => s.formal);
    const counted = long.length - formal.length;
    const bad = g.limit !== null && counted / ss.length > g.limit;
    summaries.push(`${g.name} ${long.length}/${ss.length}（${pct(long.length, ss.length)}${formal.length ? `，正式陈述 ${formal.length}` : ''}）`);
    data[g.group] = { sentences: ss.length, long: long.length, formal: formal.length, share: ss.length ? long.length / ss.length : 0 };
    if (bad) {
      lenFindings.push({ level: 'error', where: g.name, message: `不算正式陈述也有 ${counted}/${ss.length}（${pct(counted, ss.length)}），尺子是${g.limit === 0.1 ? '一成' : ' 5%'}` });
    }
    for (const s of long) {
      lenFindings.push({
        level: 'info',
        where: where(s, s.line),
        message: `${s.length} 字${s.formal ? '（正式陈述，豁免）' : ''}${g.group === 'reference' ? '（参考解答）' : ''}「${excerpt(s.text)}」`,
      });
    }
  }
  const lengthItem = item('sentence-length', '句长', `超过 ${SENTENCE_MAX} 字：${summaries.join('；')}`, lenFindings, data);

  // 一句里行内公式超过 3 个、分号串句（参考解答不显示，只列出不算）
  const fFindings: Finding[] = [];
  for (const s of all) {
    if (s.formulas > 3) {
      // 题干里下的定义没有锚点，认不出是不是正式陈述：像定义的句子请人看
      const defLike = !s.formal && DEFINITION_RE.test(s.text.replace(/\$[^$]*\$/g, ''));
      const level = s.formal || s.group === 'reference' ? 'info' : defLike ? 'review' : 'error';
      const note = s.formal
        ? '（正式陈述，豁免，后面要有白话读法）'
        : s.group === 'reference'
          ? '（参考解答，不计）'
          : defLike
            ? '（像是没加锚点的定义，是正式陈述就豁免）'
            : '';
      fFindings.push({ level, where: where(s, s.line), message: `${s.formulas} 个行内公式${note}「${excerpt(s.text, 20)}」` });
    }
  }
  const nF = fFindings.filter((f) => f.level === 'error').length;
  const formulaItem = item('formulas', '一句里的行内公式', `超过 3 个的 ${fFindings.length} 句，不合规矩的 ${nF} 句`, fFindings);

  const pFindings: Finding[] = [];
  for (const [p, ss] of sentences) {
    if (ss.length > 4) {
      pFindings.push({
        level: p.group === 'reference' ? 'info' : 'error',
        where: where(p, ss[0].line),
        message: `一段 ${ss.length} 句${p.group === 'reference' ? '（参考解答）' : ''}「${excerpt(ss[0].text)}」`,
      });
    }
  }
  const paraItem = item('paragraphs', '一段的句数', `超过 4 句的段 ${pFindings.length} 个`, pFindings);

  const sFindings: Finding[] = [];
  for (const s of all) {
    if (!s.semicolon) continue;
    const level = s.formal || s.group === 'reference' ? 'info' : 'error';
    const note = s.formal ? '（正式陈述）' : s.group === 'reference' ? '（参考解答）' : '';
    sFindings.push({ level, where: where(s, s.line), message: `分号串句${note}「${excerpt(s.text, 24)}」` });
  }
  const semiItem = item('semicolons', '分号', `句中用分号的 ${sFindings.length} 句（列表项、段末的分号不算）`, sFindings);
  return [lengthItem, formulaItem, paraItem, semiItem];
}

/** 4. 含关系符号的行内公式外面没包花括号。 */
const RELATION_RE = /(?<![\\A-Za-z])(=|<|>)|\\(le|ge|leq|geq|ne|neq|approx|in|notin|ni|subseteq|subset|supseteq|supset|subsetneq|to|mapsto|sim|simeq|cong|equiv|mid|setminus|cap|cup|leftarrow|rightarrow|Rightarrow|Leftrightarrow|iff|implies|propto|ll|gg|perp|parallel)(?![A-Za-z])/;

/** 关系符号是否在公式最外层（不在 {} 里）。KaTeX 只在最外层的关系符号、运算符后面留断行点。 */
export function topLevelRelation(tex: string): boolean {
  let depth = 0;
  for (let i = 0; i < tex.length; i++) {
    const c = tex[i];
    if (c === '\\') {
      const m = /^\\([A-Za-z]+|.)/.exec(tex.slice(i));
      const cmd = m ? m[0] : '\\';
      if (cmd === '\\{' || cmd === '\\}') {
        i += cmd.length - 1;
        continue;
      }
      if (depth === 0 && RELATION_RE.test(cmd) && RELATION_RE.exec(cmd)![0] === cmd) return true;
      i += cmd.length - 1;
      continue;
    }
    if (c === '{') depth++;
    else if (c === '}') depth--;
    else if (depth === 0 && (c === '=' || c === '<' || c === '>')) return true;
  }
  return false;
}

const OPENING = '（「『【〈《〔［｛“‘';
const CLOSING = '，。、：；！？）」』】〉》〕］｝”’…—';

export function checkBraces(paras: Para[]): CheckItem {
  const raw: Finding[] = [];
  let unsafe = 0;
  for (const p of paras) {
    if (p.group === 'reference') continue;
    const { flat } = p;
    flat.mathAt.forEach((at, k) => {
      const tex = flat.maths[k].trim();
      if (!topLevelRelation(tex)) return;
      // 紧贴中文标点的公式和标点包进不折行的组（shared/cjk-spacing.ts 的 keepPunctuationWithMath），不会断
      const prev = flat.chars[at - 1];
      const next = flat.chars[at + 1];
      if ((prev && OPENING.includes(prev)) || (next && CLOSING.includes(next))) return;
      unsafe++;
      // 表格按内容的最小宽度给窄列分宽度，一定会断（plan.md「排版规范」），算不合规矩；
      // 别处断不断看行宽：选项框、提示框窄，正文宽，已审的小节里大量没包的也没断过，请人看截图定
      const table = p.kind === 'cell';
      const narrow = /选项|提示/.test(p.where);
      const shown = tex.length > 24 ? tex.slice(0, 24) + '…' : tex;
      raw.push({ level: table ? 'error' : 'review', where: where(p, flat.lines[at]), message: `${table ? '表格里 ' : narrow ? '窄框里 ' : ''}$${shown}$`, brief: !table && !narrow });
    });
  }
  // 同一行的并成一条
  const findings: Finding[] = [];
  for (const f of raw) {
    const last = findings[findings.length - 1];
    if (last && last.where === f.where && last.level === f.level && last.brief === f.brief) last.message += `、${f.message.replace(/^(表格里|窄框里) /, '')}`;
    else findings.push({ ...f });
  }
  const nErr = raw.filter((f) => f.level === 'error').length;
  const nNarrow = raw.filter((f) => f.message.startsWith('窄框里')).length;
  return item(
    'braces',
    '关系符号外的花括号',
    `最外层有关系符号、没包 \${…}$、又不贴中文标点的行内公式 ${unsafe} 个：表格里 ${nErr} 个（不合规矩），选项、提示里 ${nNarrow} 个，正文、题干、解答里 ${unsafe - nErr - nNarrow} 个（这两类请人看 768 宽的截图定）`,
    findings,
  );
}

/** 5. 术语。 */
export function checkTerms(id: string, paras: Para[], index: ContentIndex): CheckItem {
  const domain = id.split('.').slice(0, 2).join('.');
  const chain = ancestorsOf(id, index.lessons);
  const byId = new Map(index.glossary.map((g) => [g.id, g]));
  // 词典：术语表的中文名（各领域），外加这一节里给本领域术语标记时用的简称
  const dict = new Map<string, { ids: string[]; alias: boolean }>();
  for (const g of index.glossary) {
    if (!g.zh) continue;
    const e = dict.get(g.zh) ?? { ids: [], alias: false };
    if (!e.ids.includes(g.id)) e.ids.push(g.id);
    dict.set(g.zh, e);
  }
  for (const p of paras) {
    for (const m of p.flat.marks) {
      const g = byId.get(m.id);
      if (!g || g.domain !== domain || m.label === g.zh || m.label.includes(MATH) || m.label.includes('$')) continue;
      if (Array.from(m.label).length < 2 || dict.has(m.label)) continue;
      dict.set(m.label, { ids: [m.id], alias: true });
    }
  }
  // 按首字分桶，每桶里长的在前（最长匹配）
  const byFirst = new Map<string, string[][]>();
  for (const w of [...dict.keys()].sort((a, b) => Array.from(b).length - Array.from(a).length)) {
    const chars = Array.from(w);
    byFirst.set(chars[0], [...(byFirst.get(chars[0]) ?? []), chars]);
  }
  const findings: Finding[] = [];

  // 每块拼起来查
  // 标题里的词照惯例不标（标题本身算新的一块的开头），查没标的出现时跳过标题
  type Range = { start: number; end: number };
  const blocks = new Map<number, { flat: Flat; para: Para; headings: Range[]; formal: Range[] }>();
  for (const p of paras) {
    let b = blocks.get(p.block);
    if (!b) {
      b = { flat: new Flat(), para: p, headings: [], formal: [] };
      blocks.set(p.block, b);
    }
    const start = b.flat.length + (b.flat.length ? 1 : 0);
    b.flat.append(p.flat);
    if (p.kind === 'heading') b.headings.push({ start, end: b.flat.length });
    if (p.formal) b.formal.push({ start, end: b.flat.length });
  }

  // 每一次出现（标了的、没标的）按全节的先后记下来，最后看每个术语最早的那一次括注了英文没有
  interface Occ {
    order: number;
    ids: string[];
    label: string;
    english: boolean;
    where: string;
    plain: boolean;
    problem: boolean;
    alias: boolean;
    compound: boolean;
  }
  const occs: Occ[] = [];
  const checkIds = new Set<string>();
  const ownLabel = (tid: string): boolean => byId.get(tid)?.domain === domain;
  const englishAfter = (flat: Flat, end: number, label: string): boolean => {
    if (/[（(][^）)]*[A-Za-z]/.test(label)) return true;
    let k = end;
    while (k < flat.length && /\s/u.test(flat.chars[k])) k++;
    // 「定理（直线同伦，straight-line homotopy）」：英文跟在逗号后面
    if (flat.chars[k] === '，' || flat.chars[k] === ',') {
      k++;
      while (k < flat.length && /\s/u.test(flat.chars[k])) k++;
      return LATIN_RE.test(flat.chars[k] ?? '');
    }
    // 「列紧的（sequentially compact）」「独立地一次次重复（independent trials）」：括注跟在几个字后面，中间没有标点
    for (let j = k; j < Math.min(flat.length, k + 10); j++) {
      const ch = flat.chars[j];
      if (ch === '（' || ch === '(') {
        for (let t = j + 1; t < Math.min(flat.length, j + 60); t++) {
          if (flat.chars[t] === '）' || flat.chars[t] === ')') return false;
          if (LATIN_RE.test(flat.chars[t])) return true;
        }
        return false;
      }
      if (ch === MATH || '，。；：、！？,.;:'.includes(ch)) return false;
    }
    return false;
  };

  const reviewOther = new Map<string, Finding>();
  for (const [blockNo, { flat, para, headings, formal }] of [...blocks.entries()].sort((a, b) => a[0] - b[0])) {
    const isBody = para.group === 'lecture' || para.group === 'other';
    if (para.group === 'reference') continue; // 参考解答不查英文括注和术语标记（plan.md「题目与判题」的 solution 一段）
    const ws = (line: number) => where(para, line);
    // 标记
    const markedAt = new Map<string, number>();
    for (const m of flat.marks) {
      const g = byId.get(m.id);
      if (!g) {
        findings.push({ level: 'error', where: ws(m.line), message: `标记了不存在的术语 id「${m.id}」（${m.label}）` });
        continue;
      }
      if (markedAt.has(m.id)) findings.push({ level: 'error', where: ws(m.line), message: `同一块里「${m.label}」标了第二次（${m.id}）` });
      else markedAt.set(m.id, m.start);
      if (g.domain !== domain && (chain.has(g.definedIn) || g.definedIn === id)) {
        findings.push({ level: 'error', where: ws(m.line), message: `「${m.label}」是链上 ${g.definedIn} 定义的别的领域的术语，规矩 C：不标，只括注英文` });
      }
      checkIds.add(m.id);
      occs.push({
        order: blockNo * 1e7 + m.start,
        ids: [m.id],
        label: m.label,
        english: englishAfter(flat, m.end, m.label),
        where: ws(m.line),
        plain: false,
        problem: !isBody,
        alias: false,
        compound: false,
      });
    }
    // 没标记的出现（最长匹配；跳过标记、小节链接的文字、公式）
    const skip = new Array<boolean>(flat.length).fill(false);
    for (const r of [...flat.marks, ...flat.links, ...headings]) for (let i = r.start; i < r.end; i++) skip[i] = true;
    const reported = new Set<string>();
    for (let i = 0; i < flat.length; ) {
      if (skip[i] || flat.chars[i] === MATH || !HAN_RE.test(flat.chars[i])) {
        i++;
        continue;
      }
      let hit: string | null = null;
      for (const w of byFirst.get(flat.chars[i]) ?? []) {
        if (i + w.length > flat.length) continue;
        let ok = true;
        for (let j = 0; j < w.length && ok; j++) if (skip[i + j] || flat.chars[i + j] !== w[j]) ok = false;
        if (ok) {
          hit = w.join('');
          break;
        }
      }
      if (!hit) {
        i++;
        continue;
      }
      const len = Array.from(hit).length;
      const entry = dict.get(hit)!;
      const owns = entry.ids.filter(ownLabel);
      const own = owns[0];
      const line = flat.lines[i];
      const next = flat.chars[i + len];
      const ctx = flat.show(Math.max(0, i - 6), Math.min(flat.length, i + len + 6));
      // 同一个词按意思标了别的 id（「相互独立」标成随机变量的那一条）时，不算没标
      const sameLabelBefore = flat.marks.some((m) => m.label === hit && m.start < i);
      const english = englishAfter(flat, i + len, hit);
      const prev = flat.chars[i - 1];
      const compound = next !== undefined && HAN_RE.test(next);
      // 单字的词（「基」「群」）没标时多半不是术语，不算出现
      if (len >= 2) occs.push({ order: blockNo * 1e7 + i, ids: entry.ids, label: hit, english, where: ws(line), plain: true, problem: !isBody, alias: entry.alias, compound });
      if (own) {
        owns.forEach((t) => checkIds.add(t));
        const before = owns.some((t) => markedAt.has(t) && markedAt.get(t)! < i) || sameLabelBefore;
        if (isBody && !before && !reported.has(own)) {
          reported.add(own);
          const later = markedAt.has(own);
          // 判断不了的几种，请人看：
          //  「非零向量」不是「零向量」出现；后面紧跟汉字的可能是更长的词（「同伦类」）；紧跟在公式后面的多半是「$\varepsilon$邻域」这类复合词；
          //  紧跟着括注英文、或者在本节给它下定义的卡片里的，多半是起名的地方（起名的那一段里被起名的复合词不按里面的短术语标）
          const inFormal = formal.some((r) => i >= r.start && i < r.end) && owns.some((t) => byId.get(t)?.definedIn === id);
          const reasons = [
            entry.alias ? '按本节用过的简称认的' : '',
            len < 2 ? '单字' : '',
            compound ? '后面紧跟汉字，可能是更长的词' : '',
            prev !== undefined && '非不无'.includes(prev) ? `前面是「${prev}」` : '',
            prev === MATH ? '紧跟在公式后面，可能是复合词' : '',
            english ? '后面括注了英文，可能是起名的地方' : '',
            // 同一块后面标了：多半是前一处按别的意思用的（数列的「柯西列」和度量空间的），或者是起名的复合词
            later ? '同一块后面标了，前一处可能是别的意思' : '',
            inFormal ? '在本节的定义卡片里' : '',
          ].filter(Boolean);
          findings.push({
            level: reasons.length ? 'review' : 'error',
            where: ws(line),
            message: `${later ? '标记前有没标的' : '这一块第一次出现没标'}「${hit}」（${own}${reasons.length ? `；${reasons.join('，')}` : ''}）…${ctx}…`,
          });
        }
      } else if (isBody && len >= 2) {
        // 别的领域的词：链外的，按规矩 C 可能要标；中学学过的基础词不标，所以只请人看
        const off = entry.ids.filter((t) => !chain.has(byId.get(t)?.definedIn ?? '') && byId.get(t)?.definedIn !== id);
        const anyMarked = entry.ids.some((t) => markedAt.has(t));
        if (off.length === entry.ids.length && !anyMarked && !reviewOther.has(hit)) {
          reviewOther.set(hit, { level: 'review', where: ws(line), message: `「${hit}」是链外别的领域的术语（${off.join('、')}），基础词不标；不是的话按规矩 C 标` });
        }
      }
      i += len;
    }
  }
  findings.push(...reviewOther.values());

  // 全节第一次出现括注英文：本领域的术语，加上标了的别的领域的术语；没标的别的领域的词（多半是基础词）只拿来算「已经括注过」
  occs.sort((a, b) => a.order - b.order);
  for (const tid of checkIds) {
    const f = occs.find((o) => o.ids.includes(tid));
    const g = byId.get(tid);
    if (!f || !g || f.english) continue;
    // 同一个词在更早的地方按别的 id 标过、括注过的，不再报
    if (occs.some((o) => o.order < f.order && o.label === f.label && o.english)) continue;
    // 只在题目文字里第一次出现的：链上学过的词，审查一向不报；新名词要括注。分不开，请人看
    const notes = [
      f.plain && f.compound ? '后面紧跟汉字，可能是更长的词的一部分' : '',
      f.alias ? '按本节用过的简称认的' : '',
      f.problem ? '第一次出现在题目文字里，是新名词就要括注' : '',
    ].filter(Boolean);
    findings.push({
      level: notes.length ? 'review' : 'error',
      where: f.where,
      message: `全节第一次出现的「${f.label}」没括注英文（${g.en || tid}）${notes.length ? `；${notes.join('；')}` : ''}`,
    });
  }
  const nErr = findings.filter((x) => x.level === 'error').length;
  const nRev = findings.filter((x) => x.level === 'review').length;
  return item('terms', '术语', `不合规矩 ${nErr} 处，请人看 ${nRev} 处（简称只认本节标记里用过的；题目文字可标可不标，只查重复标、不存在的 id、规矩 C 和英文括注）`, findings);
}

/** 题面要求的位数：保留 N 位小数、N 位有效数字、精确到 0.01。 */
const CN_DIGITS: Record<string, number> = { 零: 0, 〇: 0, 一: 1, 二: 2, 两: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9, 十: 10 };
function numeral(s: string): number | null {
  const t = s.trim().replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0));
  if (/^\d+$/.test(t)) return Number(t);
  if (t in CN_DIGITS) return CN_DIGITS[t];
  return null;
}

function roundAs(value: number, statement: string): { text: string; rounded: number } | null {
  const N = '\\s*([0-9０-９零〇一二两三四五六七八九十]+)\\s*';
  let m = new RegExp(`保留${N}位小数`).exec(statement) ?? new RegExp(`小数点后${N}位`).exec(statement);
  if (m) {
    const d = numeral(m[1]);
    // 双精度只有十五六位；「算到小数点后 17526200 位」这种说的也不是作答的位数
    if (d === null || d > 15) return null;
    const r = Number(value.toFixed(d));
    return { text: r.toFixed(d), rounded: r };
  }
  m = new RegExp(`${N}位有效数字`).exec(statement);
  if (m) {
    const d = numeral(m[1]);
    if (d === null || d < 1 || d > 15) return null;
    const r = Number(value.toPrecision(d));
    return { text: value.toPrecision(d), rounded: r };
  }
  m = /精确到\s*([0-9.]+)/.exec(statement);
  if (m && Number(m[1]) > 0) {
    const step = Number(m[1]);
    const r = Math.round(value / step) * step;
    const d = (m[1].split('.')[1] ?? '').length;
    return { text: r.toFixed(d), rounded: Number(r.toFixed(d)) };
  }
  return null;
}

export interface DomainLetters {
  counts: Record<string, number>;
  lessons: number;
}

/** 全领域已写小节（written、reviewed）的选择题，正确选项各字母的个数（plan.md「题目与判题」：相差不超过 2）。 */
export function domainLetters(id: string, index: ContentIndex): DomainLetters {
  const domain = id.split('.').slice(0, 2).join('.');
  const counts: Record<string, number> = {};
  let lessons = 0;
  for (const l of index.lessons.values()) {
    if (!l.id.startsWith(domain + '.') || (l.status !== 'written' && l.status !== 'reviewed')) continue;
    const file = path.join(l.dir, 'problems.yaml');
    if (!fs.existsSync(file)) continue;
    lessons++;
    try {
      const raw = parseYamlValue(readText(file)) as { answer?: { type?: string; value?: unknown } }[];
      for (const p of raw ?? []) {
        if (p?.answer?.type !== 'choice') continue;
        const vs = Array.isArray(p.answer.value) ? p.answer.value : [p.answer.value];
        for (const v of vs) {
          const letter = OPTION_LABELS[Number(v) - 1] ?? String(v);
          counts[letter] = (counts[letter] ?? 0) + 1;
        }
      }
    } catch {
      // 写坏的由 npm run content 报
    }
  }
  return { counts, lessons };
}

/** 6. 文件头、结构、题目的硬规矩。 */
export function checkRules(
  id: string,
  fm: Record<string, unknown>,
  body: BodyParse,
  problems: ProblemsParse | null,
  index: ContentIndex,
): CheckItem {
  const findings: Finding[] = [];
  const subject = id.split('.')[0];
  const data: Record<string, unknown> = {};
  // summary
  const summary = typeof fm.summary === 'string' ? fm.summary : null;
  if (summary === null) findings.push({ level: 'error', where: '文件头', message: '没写 summary' });
  else {
    const n = countChars(summary);
    data.summary = n;
    if (n > SUMMARY_MAX) findings.push({ level: 'error', where: '文件头', message: `summary ${n} 字，超过 ${SUMMARY_MAX}` });
  }
  // 这一节定义的术语的简介
  const defined = index.glossary.filter((g) => g.definedIn === id);
  const briefs: Record<string, number> = {};
  for (const g of defined) {
    const n = countChars(g.brief);
    briefs[g.id] = n;
    if (n > BRIEF_MAX) findings.push({ level: 'error', where: '_domain.yaml', message: `「${g.zh}」的简介 ${n} 字，超过 ${BRIEF_MAX}` });
  }
  data.briefs = briefs;
  // 二级标题
  const titles = SECTION_TITLES.map((t) => (t === '几何图像' ? pictureTitle(subject) : t));
  let last = -1;
  for (const h of body.headings) {
    const k = titles.indexOf(h.title);
    if (k < 0) findings.push({ level: 'error', where: `:${h.line}`, message: `不允许的二级标题「${h.title}」` });
    else if (k <= last) findings.push({ level: 'error', where: `:${h.line}`, message: `二级标题「${h.title}」重复或次序不对` });
    else last = k;
  }
  for (const t of titles.slice(0, 4)) {
    if (!body.headings.some((h) => h.title === t)) findings.push({ level: 'error', where: 'lesson.md', message: `缺二级标题「${t}」` });
  }
  // 题目
  const tiers: Record<string, string> = { easy: '简单', medium: '中等', hard: '难', thinking: '思考' };
  const choices: string[] = [];
  const numeric: string[] = [];
  if (!problems) findings.push({ level: 'error', where: 'problems.yaml', message: '没有 problems.yaml' });
  else if (!problems.raw) findings.push({ level: 'error', where: 'problems.yaml', message: problems.parseError ?? '读不了' });
  else {
    const list = problems.raw as Record<string, unknown>[];
    if (list.length !== 8) findings.push({ level: 'error', where: 'problems.yaml', message: `有 ${list.length} 道题，要恰好 8 道` });
    list.forEach((p, i) => {
      const pid = String(p?.id ?? `第${i + 1}题`);
      if (PROBLEM_IDS[i] && p?.id !== PROBLEM_IDS[i]) findings.push({ level: 'error', where: pid, message: `第 ${i + 1} 道的题号应为 ${PROBLEM_IDS[i]}` });
      if (TIER_ORDER[i] && p?.tier !== TIER_ORDER[i]) {
        findings.push({ level: 'error', where: pid, message: `应为${tiers[TIER_ORDER[i]]}题（${TIER_ORDER[i]}），这里是 ${String(p?.tier)}` });
      }
      const hints = Array.isArray(p?.hints) ? p.hints.length : 0;
      if (hints !== 3) findings.push({ level: 'error', where: pid, message: `提示 ${hints} 条，要恰好 3 条` });
      const a = p?.answer as { type?: string; value?: unknown; multiple?: boolean; exact?: boolean; options?: unknown[] } | undefined;
      if (!a) return;
      if (a.type === 'choice') {
        const vs = (Array.isArray(a.value) ? a.value : [a.value]).map((v) => OPTION_LABELS[Number(v) - 1] ?? String(v));
        choices.push(`${pid} ${vs.join('')}`);
      } else if ((a.type === 'number' || a.type === 'tuple' || a.type === 'set') && !a.exact) {
        const tol = p.tolerance as { rel?: number; abs?: number } | undefined;
        const rel = tol?.rel ?? 1e-3;
        const abs = tol?.abs ?? 1e-9;
        const statement = String(p.statement ?? '');
        const values = (Array.isArray(a.value) ? a.value : [a.value]).map((v) => evaluateValue(v));
        const nums = values.map((r) => (r.ok ? r.value : Number.NaN));
        const precision = PRECISION_RE.exec(statement);
        const tolText = tol ? `tolerance ${tol.rel !== undefined ? `rel ${tol.rel}` : ''}${tol.rel !== undefined && tol.abs !== undefined ? '、' : ''}${tol.abs !== undefined ? `abs ${tol.abs}` : ''}` : '默认容差（rel 1e-3）';
        let note = '';
        if (precision && !tol) findings.push({ level: 'error', where: pid, message: `题面写了精度要求（「${precision[0].trim()}」），没写 tolerance` });
        if (precision) {
          const tries = nums.map((v) => (Number.isFinite(v) ? roundAs(v, statement) : null));
          if (tries.every((t) => t)) {
            const ok = tries.every((t, j) => Math.abs(t!.rounded - nums[j]) <= Math.max(abs, rel * Math.abs(nums[j])));
            note = `；照题面的位数填 ${tries.map((t) => t!.text).join(', ')} → ${ok ? '判对' : '判错'}`;
            if (!ok) findings.push({ level: 'error', where: pid, message: `照题面的位数四舍五入填 ${tries.map((t) => t!.text).join(', ')} 会判错（${tolText}）` });
          } else note = '；题面的位数认不出，请人照题面试填一遍';
        } else {
          const long = nums.some((v) => Number.isFinite(v) && Number(v.toPrecision(7)) !== Number(v.toPrecision(12)));
          if (long) {
            findings.push({ level: 'review', where: pid, message: `答案 ${nums.map((v) => v.toPrecision(7)).join(', ')} 是长小数，题面没写保留几位：要读者填精确式子就没事，要填小数就写明位数、配 tolerance` });
          }
        }
        numeric.push(`${pid} ${a.type} ${nums.map((v) => (Number.isFinite(v) ? Number(v.toPrecision(7)) : '求不出')).join(', ')}，${tolText}${note}`);
      }
    });
  }
  const letters = domainLetters(id, index);
  const counts = Object.values(letters.counts);
  const spread = counts.length ? Math.max(...counts) - Math.min(...counts) : 0;
  const lettersText = Object.keys(letters.counts).sort().map((k) => `${k} ${letters.counts[k]}`).join('、');
  if (spread > 2) {
    findings.push({ level: 'info', where: '全领域', message: `已写 ${letters.lessons} 节的正确选项 ${lettersText}，最多和最少差 ${spread}，超过 2（全领域的事，收尾时调选项顺序）` });
  }
  data.choices = choices;
  data.numeric = numeric;
  data.domainLetters = letters;
  const summaryText = [
    `summary ${data.summary ?? '—'} 字`,
    defined.length ? `本节定义的术语简介 ${Object.values(briefs).join('、')} 字` : '本节不定义术语',
    `选择题正确选项 ${choices.join('，') || '无'}`,
    `全领域 ${lettersText || '无'}`,
  ].join('；');
  const it = item('rules', '文件头和题目', summaryText, findings, data);
  return it;
}

/** 7. 列出来供人对一遍：「（暂找不到来源）」的句子，含「都、只有、一定、总是、凡是、任何」的断言句。 */
export const ABSOLUTE_RE = /都|只有|一定|总是|凡是|任何/;

export function checkAssertions(paras: Para[]): CheckItem[] {
  const all = paras.filter((p) => p.kind === 'para').flatMap((p) => splitSentences(p));
  const unsourced = all.filter((s) => s.text.includes('（暂找不到来源）'));
  const a = item(
    'unsourced',
    '暂找不到来源',
    `${unsourced.length} 句`,
    unsourced.map((s) => ({ level: 'info' as const, where: where(s, s.line), message: `「${excerpt(s.text, 24)}」` })),
  );
  const absolute = all.filter((s) => ABSOLUTE_RE.test(s.text.replace(/\$[^$]*\$/g, '')));
  const b = item(
    'absolute',
    '断言句',
    `含「都、只有、一定、总是、凡是、任何」的 ${absolute.length} 句（只列出，供人对一遍条件，不算问题）`,
    absolute.map((s) => {
      const t = s.text;
      const m = ABSOLUTE_RE.exec(t.replace(/\$[^$]*\$/g, (x) => '□'.repeat(x.length)))!;
      const from = Math.max(0, m.index - 10);
      const shown = (from > 0 ? '…' : '') + t.slice(from, m.index + m[0].length + 10) + (m.index + m[0].length + 10 < t.length ? '…' : '');
      // 「都」太常见，给人看的文字里只列位置；「只有、一定、总是、凡是、任何」展开
      const onlyDou = !/只有|一定|总是|凡是|任何/.test(t.replace(/\$[^$]*\$/g, ''));
      return { level: 'info' as const, where: where(s, s.line), message: `「${shown}」${s.formal ? '（正式陈述）' : ''}`, brief: onlyDou };
    }),
  );
  return [a, b];
}

/** 构建会报的错误、警告（只限这一节的 lesson.md、problems.yaml）。 */
export function checkBuild(root: string, id: string, lessonFile: string): CheckItem {
  const [s, d] = id.split('.');
  const domainFile = path.join(root, 'content', s, d, '_domain.yaml');
  const findings: Finding[] = [];
  try {
    const domain = processDomain(domainFile, relPosix(root, domainFile), `${s}.${d}`, new Diagnostics());
    if (!domain) return item('build', '构建', '_domain.yaml 读不了，请跑 npm run content', [{ level: 'error', where: '_domain.yaml', message: '读不了' }]);
    const diags = new Diagnostics();
    processLesson(lessonFile, relPosix(root, lessonFile), id, domain, diags);
    for (const x of diags.items) {
      findings.push({ level: x.level === 'error' ? 'error' : 'info', where: `${x.file.split('/').pop()}${x.line ? `:${x.line}` : ''}`, message: x.message });
    }
  } catch (error) {
    findings.push({ level: 'error', where: 'lesson.md', message: `构建这一节时出错：${(error as Error).message}` });
  }
  const nErr = findings.filter((f) => f.level === 'error').length;
  return item('build', '构建（只这一节）', `${nErr} 个错误，${findings.length - nErr} 个警告（链接、跨节的术语检查要跑 npm run content）`, findings);
}

// ───────────────────────── 汇总 ─────────────────────────

export function checkLesson(root: string, id: string, index = indexContent(root)): LessonReport {
  const meta = index.lessons.get(id);
  if (!meta) throw new Error(`没有找到小节「${id}」（在 ${path.join(root, 'content')} 下找的）`);
  const lessonFile = path.join(meta.dir, 'lesson.md');
  const source = readText(lessonFile);
  const fm = frontmatterOf(lessonFile) ?? {};
  const subject = id.split('.')[0];
  const ruler = subject === 'physics' ? '全节' : '讲解加例题';
  if (meta.status === 'outline') {
    return { id, root, status: meta.status, ruler, items: [], errorCount: 0 };
  }
  const body = parseBody(source, subject);
  const problemsFile = path.join(meta.dir, 'problems.yaml');
  const problems = fs.existsSync(problemsFile)
    ? parseProblems(readText(problemsFile), relPosix(root, problemsFile), body.paras.reduce((n, p) => Math.max(n, p.block), 0) + 1)
    : null;
  const paras = [...body.paras, ...(problems?.paras ?? [])];
  const minutes = typeof fm.minutes === 'number' ? fm.minutes : null;
  const items: CheckItem[] = [
    checkLength(id, body, minutes),
    ...checkSentences(paras),
    checkBraces(paras),
    checkTerms(id, paras, index),
    checkRules(id, fm, body, problems, index),
    ...checkAssertions(paras),
    checkBuild(root, id, lessonFile),
  ];
  const errorCount = items.reduce((n, it) => n + it.findings.filter((f) => f.level === 'error').length, 0);
  return { id, root, status: meta.status, ruler, items, errorCount };
}

const MARKS: Record<Level, string> = { ok: '✓', error: '✗', review: '?', info: '·' };

/** 给人看的文字：每项一行；有问题的项展开，不合规矩的排在前面。 */
export function formatReport(r: LessonReport, maxPerItem = 40): string {
  const out: string[] = [];
  out.push(`${r.id}（${r.status}，篇幅的尺子：${r.ruler}）  ✗ 不合规矩  ? 请人看  · 提示`);
  if (r.status === 'outline') {
    out.push('还是 outline，没有正文可查。');
    return out.join('\n');
  }
  for (const it of r.items) {
    out.push(`${MARKS[it.level]} ${it.title}：${it.summary}`);
    const order: Record<string, number> = { error: 0, review: 1, info: 2 };
    const full = it.findings.filter((f) => !f.brief).sort((a, b) => order[a.level] - order[b.level]);
    for (const f of full.slice(0, maxPerItem)) out.push(`    ${MARKS[f.level]} ${f.where}  ${f.message}`);
    if (full.length > maxPerItem) out.push(`    …还有 ${full.length - maxPerItem} 条（--json 里有全部）`);
    const brief = it.findings.filter((f) => f.brief);
    if (brief.length) {
      const refs = [...new Set(brief.map((f) => f.where))];
      const shown = refs.slice(0, 60).join(' ');
      out.push(`    ${MARKS[brief[0].level]} 另有 ${brief.length} 条只列位置：${shown}${refs.length > 60 ? ' …' : ''}`);
    }
  }
  out.push(r.errorCount ? `不合规矩 ${r.errorCount} 处。` : '没有不合规矩的项。');
  return out.join('\n');
}
