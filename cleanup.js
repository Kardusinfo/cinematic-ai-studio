const fs = require('fs');
const path = './app/project/[id]/page.tsx';
let content = fs.readFileSync(path, 'utf8');

content = content.replace(/bg-white border-4 border-black shadow-\[4px_4px_0_0_#000\] rounded-2xl\/50 border border-black rounded-2xl overflow-hidden/g, 'bg-white border-4 border-black shadow-[8px_8px_0_0_#000] rounded-[2rem] overflow-hidden');
content = content.replace(/p-6 border-b border-black bg-white border-4 border-black shadow-\[4px_4px_0_0_#000\] rounded-2xl/g, 'p-6 border-b-4 border-black bg-[#ff90e8]');

content = content.replace(/bg-[#ff90e8] text-white/g, 'bg-[#ff90e8] text-black');

content = content.replace(/bg-background flex/g, 'bg-[#f4f4f5] flex');
content = content.replace(/bg-background\/80/g, 'bg-[#f4f4f5]');
content = content.replace(/bg-[#3b82f6] border-2 border-black shadow-\[2px_2px_0_0_#000\] text-white hover:translate-x-\[2px\] hover:translate-y-\[2px\] hover:shadow-none text-white/g, 'bg-[#3b82f6] border-2 border-black shadow-[4px_4px_0_0_#000] text-black font-black hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none');
content = content.replace(/text-white flex items-center/g, 'text-black flex items-center');

content = content.replace(/font-semibold text-zinc-300/g, 'font-black text-black text-base uppercase');
content = content.replace(/text-zinc-600 font-bold leading-relaxed/g, 'text-zinc-600 font-bold leading-relaxed');

content = content.replace(/border-zinc-800\/50/g, 'border-black border-dashed border-2');

fs.writeFileSync(path, content, 'utf8');
console.log('Cleaned up');
