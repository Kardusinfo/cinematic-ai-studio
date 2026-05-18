const fs = require('fs');
const path = './app/project/[id]/page.tsx';
let content = fs.readFileSync(path, 'utf8');

content = content.replace(/dark:bg-zinc-900\/40 dark:bg-\[#121214\]/g, 'dark:bg-[#121214]');
content = content.replace(/text-zinc-900 dark:text-white font-semibold text-zinc-900 dark:text-white/g, 'text-zinc-900 dark:text-white font-semibold');
content = content.replace(/text-zinc-900 dark:text-white shadow-xl shadow-black\/5 text-zinc-900 dark:text-white font-semibold shadow-sm/g, 'text-zinc-900 dark:text-white font-semibold shadow-sm');
content = content.replace(/hover:text-zinc-900 dark:text-white/g, 'hover:text-zinc-900 dark:hover:text-white');
content = content.replace(/text-zinc-800 font-semibold hover:text-zinc-900 dark:hover:text-white font-semibold/g, 'text-zinc-800 dark:text-zinc-200 font-semibold hover:text-zinc-900 dark:hover:text-white');
content = content.replace(/dark:bg-\[#121214\]\/80/g, 'dark:bg-[#121214]/80');
content = content.replace(/bg-yellow-100 dark:bg-yellow-900\/20 border-0 ring-1 ring-black\/5 dark:ring-white\/10 text-zinc-900 dark:text-white shadow-xl shadow-black\/5/g, 'bg-zinc-200/50 dark:bg-zinc-800/50');
content = content.replace(/bg-white dark:bg-zinc-900\/40 dark:bg-\[#121214\]/g, 'bg-zinc-50 dark:bg-[#121214]');

fs.writeFileSync(path, content, 'utf8');
