const fs = require('fs');
const file = './app/project/[id]/page.tsx';
let data = fs.readFileSync(file, 'utf8');

data = data.replace(
  /} from "lucide-react";/,
  `  Menu,
  X,
} from "lucide-react";`
);

data = data.replace(
  /const \[activeTab, setActiveTab\] = useState<\n    "details" \| "characters" \| "scenes"\n  >\("details"\);/m,
  `const [activeTab, setActiveTab] = useState<
    "details" | "characters" | "scenes"
  >("details");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);`
);

const newSidebar = `{/* Top Mobile Bar */}
      <div className="md:hidden flex items-center justify-between h-16 px-4 border-b border-black/5 dark:border-white/10 shrink-0 relative z-30 bg-white/70 dark:bg-[#121214]/70 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.push("/")}
            className="-ml-2"
          >
            <ArrowLeft className="w-5 h-5 text-zinc-600 dark:text-zinc-400" />
          </Button>
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold">
              Studio Mode
            </span>
            <h1 className="text-sm font-bold text-zinc-900 dark:text-white truncate max-w-[200px]">
              {project.name || "Untitled"}
            </h1>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <Menu className="w-6 h-6 text-zinc-600 dark:text-zinc-400" />
        </Button>
      </div>

      {/* Sidebar Navigation */}
      <aside
        className={\`fixed inset-y-0 left-0 z-50 w-64 border-r border-black/5 dark:border-white/10 bg-white dark:bg-[#121214] md:bg-white/70 md:dark:bg-[#121214]/70 md:backdrop-blur-xl flex flex-col shrink-0 transform transition-transform duration-300 md:relative md:translate-x-0 \${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }\`}
      >
        <div className="h-16 flex items-center justify-between px-6 border-b border-black/5 dark:border-white/10">
          <div className="flex items-center">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.push("/")}
              className="-ml-2 mr-2 hidden md:flex"
            >
              <ArrowLeft className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
            </Button>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold">
                Studio Mode
              </span>
              <h1 className="text-sm font-bold text-zinc-900 dark:text-white truncate max-w-[120px] md:max-w-[150px]">
                {project.name || "Untitled"}
              </h1>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMobileMenuOpen(false)}
            className="md:hidden"
          >
            <X className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
          </Button>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          <TabButton
            active={activeTab === "details"}
            onClick={() => { setActiveTab("details"); setIsMobileMenuOpen(false); }}
            icon={Settings}
            label="Project Setup"
          />
          <TabButton
            active={activeTab === "characters"}
            onClick={() => { setActiveTab("characters"); setIsMobileMenuOpen(false); }}
            icon={Users}
            label="Cast & Personas"
          />
          <TabButton
            active={activeTab === "scenes"}
            onClick={() => { setActiveTab("scenes"); setIsMobileMenuOpen(false); }}
            icon={Film}
            label="Storyboard & Script"
          />
        </nav>`;

data = data.replace(/\{\/\* Sidebar Navigation \*\/\}\n\s+<aside className="w-64 border-r border-black\/5 dark:border-white\/10 bg-white\/70 dark:bg-\[#121214\]\/70 backdrop-blur-xl flex flex-col shrink-0 relative z-20">\n\s+<div className="h-16 flex items-center px-6 border-b border-black\/5 dark:border-white\/10">\n\s+<Button\n\s+variant="ghost"\n\s+size="icon"\n\s+onClick=\{\(\) => router.push\("\/"\)\}\n\s+className="-ml-2 mr-2"\n\s+>\n\s+<ArrowLeft className="w-4 h-4 text-zinc-600 dark:text-zinc-400" \/>\n\s+<\/Button>\n\s+<div className="flex flex-col">\n\s+<span className="text-\[10px\] uppercase tracking-wider text-zinc-500 font-bold">\n\s+Studio Mode\n\s+<\/span>\n\s+<h1 className="text-sm font-bold text-zinc-900 dark:text-white truncate max-w-\[150px\]">\n\s+\{project.name \|\| "Untitled"\}\n\s+<\/h1>\n\s+<\/div>\n\s+<\/div>\n\n\s+<nav className="flex-1 p-4 space-y-1 overflow-y-auto">\n\s+<TabButton\n\s+active=\{activeTab === "details"\}\n\s+onClick=\{\(\) => setActiveTab\("details"\)\}\n\s+icon=\{Settings\}\n\s+label="Project Setup"\n\s+\/>\n\s+<TabButton\n\s+active=\{activeTab === "characters"\}\n\s+onClick=\{\(\) => setActiveTab\("characters"\)\}\n\s+icon=\{Users\}\n\s+label="Cast & Personas"\n\s+\/>\n\s+<TabButton\n\s+active=\{activeTab === "scenes"\}\n\s+onClick=\{\(\) => setActiveTab\("scenes"\)\}\n\s+icon=\{Film\}\n\s+label="Storyboard & Script"\n\s+\/>\n\s+<\/nav>/m, newSidebar);

data = data.replace(
  /<div className="flex h-screen bg-zinc-50 dark:bg-\[#121214\] overflow-hidden relative">/,
  `<div className="flex flex-col md:flex-row h-screen bg-zinc-50 dark:bg-[#121214] overflow-hidden relative">`
);

data = data.replace(
  /\{\/\* Main Content Area \*\/\}\n\s+<main className="flex-1 overflow-y-auto relative z-10">/,
  `{/* Overlay for mobile menu */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto relative z-10 w-full overflow-x-hidden">`
);

fs.writeFileSync(file, data);
