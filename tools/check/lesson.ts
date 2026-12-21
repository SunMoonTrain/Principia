// 写稿、审查一节时要数、要查的东西一次输出：
//   node_modules/.bin/tsx tools/check/lesson.ts <小节 id> [--json]
// 默认输出给人看的中文文字（✗ 不合规矩、? 请人看、· 提示）；--json 输出同样内容的结构化结果。
// 有不合规矩的项时退出码为 1，只有提示、请人看的项时为 0。
// 读的是当前目录所在的那份仓库的 content/（在 git 工作树里跑就是那个工作树的）。口径见 lesson-lib.ts 开头。

import { checkLesson, findRoot, formatReport } from './lesson-lib.ts';

const USAGE = '用法：tsx tools/check/lesson.ts <小节 id，如 math.topology.homotopy> [--json]';

const args = process.argv.slice(2);
const json = args.includes('--json');
const rest = args.filter((a) => a !== '--json');
if (rest.includes('-h') || rest.includes('--help')) {
  console.log(USAGE);
  process.exit(0);
}
const unknown = rest.filter((a) => a.startsWith('-'));
if (unknown.length || rest.length !== 1) {
  console.error(unknown.length ? `不认识的选项 ${unknown.join(' ')}\n${USAGE}` : USAGE);
  process.exit(2);
}

const root = findRoot(process.cwd());
if (!root) {
  console.error('当前目录往上找不到含 content/ 和 package.json 的仓库目录');
  process.exit(2);
}

try {
  const report = checkLesson(root, rest[0]);
  process.stdout.write((json ? JSON.stringify(report, null, 2) : formatReport(report)) + '\n');
  process.exitCode = report.errorCount ? 1 : 0;
} catch (error) {
  console.error((error as Error).message);
  process.exitCode = 2;
}
