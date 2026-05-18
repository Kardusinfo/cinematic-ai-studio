const fs = require('fs');
const path = './app/project/[id]/page.tsx';
let content = fs.readFileSync(path, 'utf8');

// The file currently has a lot of neo-brutalism classes like:
// bg-white border-4 border-black shadow-[4px_4px_0_0_#000] rounded-2xl
// Let's replace them to soft modern glassmorphism.

content = content.replace(/border-4 border-black/g, 'border-0 ring-1 ring-black/5 dark:ring-white/10');
content = content.replace(/border-2 border-black/g, 'border-0 ring-1 ring-black/5 dark:ring-white/10');
content = content.replace(/border-t-4 border-black/g, 'border-t border-black/5 dark:border-white/10');
content = content.replace(/border-black/g, 'border-black/5 dark:border-white/10');
content = content.replace(/shadow-\[.*?\]/g, 'shadow-xl shadow-black/5');

content = content.replace(/bg-white/g, 'bg-white dark:bg-zinc-900/50');
content = content.replace(/bg-\[#f4f4f5\]/g, 'bg-zinc-50 dark:bg-[#121214]');
content = content.replace(/bg-\[#ff90e8\]/g, 'bg-indigo-50 dark:bg-indigo-500/10');
content = content.replace(/bg-\[#fde047\]/g, 'bg-amber-100 dark:bg-amber-500/10');
content = content.replace(/bg-\[#e5e7eb\]/g, 'bg-zinc-100 dark:bg-zinc-800');
content = content.replace(/bg-\[#ffd83d\]/g, 'bg-yellow-100 dark:bg-yellow-900/20');
content = content.replace(/bg-\[#3b82f6\]/g, 'bg-blue-600');
content = content.replace(/bg-\[#10b981\]/g, 'bg-emerald-600');
content = content.replace(/bg-\[#a78bfa\]/g, 'bg-purple-100 dark:bg-purple-500/10');
content = content.replace(/bg-[#fce7f3]/g, 'bg-pink-50 dark:bg-pink-500/5');
content = content.replace(/bg-zinc-50/g, 'bg-white dark:bg-zinc-900/40');

content = content.replace(/text-black/g, 'text-zinc-900 dark:text-white');
content = content.replace(/fill-black/g, 'fill-zinc-900 dark:fill-white');
content = content.replace(/font-black/g, 'font-bold');
content = content.replace(/font-bold/g, 'font-semibold');

// Revert hover states
content = content.replace(/hover:translate-x-\[2px\] hover:translate-y-\[2px\] hover:shadow-none/g, 'hover:-translate-y-1 hover:shadow-2xl transition-all');

// Convert specific text sizes
content = content.replace(/uppercase tracking-widest/g, 'uppercase tracking-wider');

fs.writeFileSync(path, content, 'utf8');
console.log('Project page revamped');
