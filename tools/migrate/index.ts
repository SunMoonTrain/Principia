// 换题以后的进度迁移，由你自己运行（先关掉网站）：
//   npm run migrate              只列出会动哪些记录，不改文件
//   npm run migrate -- --apply   真的迁移
// 换过的题记在 tools/migrate/swapped.json。旧记录归进 progress/retired/，不删除。

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { migrate, type Swap } from './lib.ts';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const args = process.argv.slice(2);
const unknown = args.filter((a) => a !== '--apply');
if (unknown.length) {
  console.error(`不认识 ${unknown.join(' ')}。用法：npm run migrate [-- --apply]`);
  process.exit(1);
}
const apply = args.includes('--apply');
const swaps = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools', 'migrate', 'swapped.json'), 'utf8')) as Swap[];
const { moved, notes } = await migrate(path.join(ROOT, 'progress'), swaps, apply);
console.log(`换过 ${swaps.length} 道题，其中 ${moved.length} 道有旧的作答记录，${notes.length} 份旧笔记。`);
for (const line of moved) console.log(`  ${line}`);
for (const line of notes) console.log(`  ${line}`);
if (!moved.length && !notes.length) console.log('没有要迁移的。');
else if (apply) console.log('已归进 progress/retired/，新题从空白开始。');
else console.log('以上只是预览，没有改文件。先关掉网站，再运行：npm run migrate -- --apply');
