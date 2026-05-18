const fs = require('fs');
const path = './app/project/[id]/page.tsx';
let content = fs.readFileSync(path, 'utf8');

content = content.replace(/hover:bg-zinc-700/g, 'hover:bg-black/10 hover:text-black');
content = content.replace(/border-black\/50/g, 'border-black');

fs.writeFileSync(path, content, 'utf8');
