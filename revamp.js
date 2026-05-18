const fs = require('fs');

const path = './app/project/[id]/page.tsx';
let content = fs.readFileSync(path, 'utf8');

// General replacements
content = content.replace(/bg-background/g, 'bg-[#f4f4f5]');
content = content.replace(/bg-zinc-900/g, 'bg-white border-4 border-black shadow-[4px_4px_0_0_#000] rounded-2xl');
content = content.replace(/bg-zinc-950\/50/g, 'bg-white border-2 border-black');
content = content.replace(/bg-zinc-950/g, 'bg-white border-2 border-black shadow-[2px_2px_0_0_#000]');

content = content.replace(/border-zinc-800/g, 'border-black');
content = content.replace(/border-zinc-700/g, 'border-black');

content = content.replace(/text-zinc-500/g, 'text-zinc-600 font-bold');
content = content.replace(/text-zinc-400/g, 'text-zinc-700 font-bold');
content = content.replace(/text-zinc-300/g, 'text-zinc-800 font-black');
content = content.replace(/text-zinc-200/g, 'text-zinc-900 font-black');
content = content.replace(/text-white/g, 'text-black font-black');

content = content.replace(/bg-zinc-800\/50/g, 'bg-[#e5e7eb] border-2 border-black');
content = content.replace(/bg-zinc-800/g, 'bg-[#ffd83d] border-2 border-black text-black shadow-[2px_2px_0_0_#000]');

// Tab replacements
content = content.replace(/bg-red-500\/10/g, 'bg-[#ff90e8]');
content = content.replace(/border-red-500\/50/g, 'border-black');

content = content.replace(/bg-indigo-600/g, 'bg-[#3b82f6] border-2 border-black shadow-[2px_2px_0_0_#000] text-white');
content = content.replace(/hover:bg-indigo-700/g, 'hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none');
content = content.replace(/bg-emerald-600/g, 'bg-[#10b981] border-2 border-black shadow-[2px_2px_0_0_#000]');

content = content.replace(/shadow-lg shadow-indigo-900\/20/g, '');
content = content.replace(/shadow-\[0_0_15px_rgba.*?\]/g, '');


fs.writeFileSync(path, content, 'utf8');
console.log('Revamped file');
