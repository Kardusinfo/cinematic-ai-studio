"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useStore, Project, Character, Scene } from "@/store/useProjectStore";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/forms";
import {
  ArrowLeft,
  Users,
  Film,
  Settings,
  Sparkles,
  Loader2,
  Play,
  Image as ImageIcon,
  Video,
  Wand2,
  Plus,
  Trash2,
  Download,
  Check,
  ChevronDown,
  Upload,
  LayoutGrid,
  List,
  Menu,
  X,
} from "lucide-react";

export default function ProjectDashboard() {
  const params = useParams();
  const router = useRouter();
  const projectId = params.id as string;
  const {
    projects,
    updateProject,
    setActiveProject,
    addCharacter,
    updateCharacter,
    deleteCharacter,
    addScene,
    updateScene,
    deleteScene,
  } = useStore();

  const [activeTab, setActiveTab] = useState<
    "details" | "characters" | "scenes"
  >("details");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    setActiveProject(projectId);
  }, [projectId, setActiveProject]);

  const project = projects.find((p) => p.id === projectId);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center text-zinc-600 font-semibold">
        Loading project...
      </div>
    );
  }

  const exportScript = () => {
    let scriptText = `${project.name.toUpperCase()}\n\n`;
    scriptText += `LOGLINE:\n${project.logline}\n\n`;

    scriptText += `CHARACTERS:\n`;
    project.characters.forEach((c) => {
      scriptText += `${c.name.toUpperCase()} (${c.role})\n${c.description}\n\n`;
    });

    scriptText += `SCENES:\n\n`;
    const sortedScenes = [...project.scenes].sort((a, b) => {
      if (a.act !== b.act) return a.act - b.act;
      return a.sequence - b.sequence;
    });

    sortedScenes.forEach((s) => {
      scriptText += `ACT ${s.act} - SCENE ${s.sequence}\n`;
      scriptText += `${s.setting || "INT. LOCATION"}\n\n`;
      if (s.description) scriptText += `${s.description}\n\n`;
      if (s.narration) scriptText += `NARRATION/DIALOGUE:\n${s.narration}\n\n`;
      scriptText += `----------------------------------------\n\n`;
    });

    const blob = new Blob([scriptText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${project.name.replace(/\\s+/g, "_")}_script.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col md:flex-row h-screen bg-zinc-50 dark:bg-[#121214] overflow-hidden relative">
      {/* Grid Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(128,128,128,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(128,128,128,0.1) 1px, transparent 1px)",
          backgroundSize: "100px 100px",
        }}
      />

      {/* Top Mobile Bar */}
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
        className={`fixed inset-y-0 left-0 z-50 w-64 border-r border-black/5 dark:border-white/10 bg-white dark:bg-[#121214] md:bg-white/70 md:dark:bg-[#121214]/70 md:backdrop-blur-xl flex flex-col shrink-0 transform transition-transform duration-300 md:relative md:translate-x-0 ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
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
            onClick={() => {
              setActiveTab("details");
              setIsMobileMenuOpen(false);
            }}
            icon={Settings}
            label="Project Setup"
          />
          <TabButton
            active={activeTab === "characters"}
            onClick={() => {
              setActiveTab("characters");
              setIsMobileMenuOpen(false);
            }}
            icon={Users}
            label="Cast & Personas"
          />
          <TabButton
            active={activeTab === "scenes"}
            onClick={() => {
              setActiveTab("scenes");
              setIsMobileMenuOpen(false);
            }}
            icon={Film}
            label="Storyboard & Script"
          />
        </nav>

        <div className="p-4 border-t border-black/5 dark:border-white/10 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-100 dark:bg-zinc-800/80 text-xs font-semibold text-orange-600 dark:text-zinc-300 w-full justify-center">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
            Cloud Sync Active
          </div>
          <Button
            variant="outline"
            onClick={exportScript}
            className="w-full bg-white dark:bg-zinc-900 border-0 ring-1 ring-black/5 dark:ring-white/10 shadow-sm text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white font-bold h-10 hover:shadow-lg transition-all"
          >
            <Download className="w-4 h-4 mr-2" /> Export Script
          </Button>
        </div>
      </aside>

      {/* Overlay for mobile menu */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto relative z-10 w-full overflow-x-hidden">
        <div className="max-w-6xl mx-auto p-6 md:p-10 min-h-full">
          <AnimatePresence mode="wait">
            {activeTab === "details" && (
              <motion.div
                key="details"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <ProjectDetailsTab
                  project={project}
                  updateProject={(data) => updateProject(project.id, data)}
                />
              </motion.div>
            )}
            {activeTab === "characters" && (
              <motion.div
                key="characters"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <CharactersTab project={project} />
              </motion.div>
            )}
            {activeTab === "scenes" && (
              <motion.div
                key="scenes"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <ScenesTab project={project} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

// --- Tabs Components ---

function TabButton({ active, onClick, icon: Icon, label }: any) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all ${
        active
          ? "bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white font-bold shadow-md ring-1 ring-black/5 dark:ring-white/10"
          : "text-zinc-500 dark:text-zinc-400 font-semibold hover:text-zinc-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-white/5"
      }`}
    >
      <Icon className={`w-4 h-4 ${active ? "text-orange-500" : ""}`} />
      <span>{label}</span>
    </button>
  );
}

function ProjectDetailsTab({
  project,
  updateProject,
}: {
  project: Project;
  updateProject: (data: Partial<Project>) => void;
}) {
  const [generatingLogline, setGeneratingLogline] = useState(false);
  const [generatingStory, setGeneratingStory] = useState(false);

  const genres = [
    "Sci-Fi",
    "Fantasy",
    "Action",
    "Thriller",
    "Horror",
    "Drama",
    "Comedy",
    "Cyberpunk",
    "Noir",
  ];
  const styles = [
    {
      label: "Cinematic Realistic",
      desc: "35mm lens, 8k resolution, dramatic lighting",
      val: "Cinematic realistic film, 35mm lens, 8k resolution, highly detailed, dramatic lighting",
    },
    {
      label: "Anime / Studio Ghibli",
      desc: "Hand-drawn, vibrant, atmospheric",
      val: "Anime style, Studio Ghibli, beautifully hand drawn, vibrant colors, atmospheric",
    },
    {
      label: "Dark Fantasy",
      desc: "Gothic, moody, ethereal",
      val: "Dark Fantasy, Gothic, highly detailed, moody lighting, ethereal",
    },
    {
      label: "Neon Cyberpunk",
      desc: "High contrast, neon lights, rainy",
      val: "Cyberpunk, neon lights, rainy city, futuristic aesthetics, high contrast",
    },
    {
      label: "Film Noir (B&W)",
      desc: "1940s, black and white, dynamic shadows",
      val: "Noir film, black and white, high contrast, dramatic shadows, 1940s vintage",
    },
    {
      label: "3D Animation (Pixar)",
      desc: "Soft lighting, expressive",
      val: "3D Animation, Pixar style, soft lighting, clean shapes, highly expressive",
    },
    {
      label: "Classic Disney 2D",
      desc: "Nostalgic, hand-drawn, expressive",
      val: "Classic Disney 2D animation style, hand-drawn, nostalgic, highly expressive, colorful",
    },
    {
      label: "Modern Disney 3D",
      desc: "Magical, detailed, vibrant",
      val: "Modern Disney 3D CG animation style, magical, vibrant colors, highly detailed, expressive characters",
    },
    {
      label: "Cute Chibi / Kawaii",
      desc: "Adorable, pastel, soft",
      val: "Cute Chibi style, Kawaii, adorable characters, pastel colors, soft lighting",
    },
  ];

  const handleGenerateLogline = async () => {
    if (!project.name) return;
    setGeneratingLogline(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "logline",
          payload: {
            title: project.name,
            genre: project.genre || "Drama",
            language: project.language,
          },
        }),
      });
      const data = await res.json();
      if (data.logline) {
        updateProject({ logline: data.logline });
      }
    } catch (error) {
      console.error(error);
    } finally {
      setGeneratingLogline(false);
    }
  };

  const handleGenerateStory = async () => {
    if (!project.logline) return;
    setGeneratingStory(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "story",
          payload: {
            title: project.name,
            logline: project.logline,
            genre: project.genre || "Drama",
            language: project.language,
          },
        }),
      });
      const data = await res.json();
      if (data.story) {
        updateProject({ story: data.story });
      }
    } catch (error) {
      console.error(error);
    } finally {
      setGeneratingStory(false);
    }
  };

  return (
    <div className="max-w-3xl space-y-8">
      {/* Core Concept Section */}
      <div className="bg-white dark:bg-[#1C1C21] border border-zinc-200 dark:border-white/10 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-6 bg-indigo-50/50 dark:bg-[#1C1C21] border-b border-zinc-200 dark:border-white/10">
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-white font-semibold flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-400" />
            Core Concept
          </h2>
          <p className="text-sm text-zinc-700 dark:text-zinc-400 font-medium mt-1">
            Define the fundamental story, genre, and structure of your film.
          </p>
        </div>

        <div className="p-6 space-y-8">
          <div className="space-y-3">
            <label className="text-sm font-semibold text-zinc-800 dark:text-zinc-300 font-semibold">
              Film Title
            </label>
            <Input
              value={project.name}
              onChange={(e) => updateProject({ name: e.target.value })}
              className="text-xl h-14 bg-zinc-50 dark:bg-black/20 border border-zinc-200 dark:border-white/10 text-zinc-900 dark:text-zinc-100 font-semibold px-4"
              placeholder="Enter your movie title..."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
            <div className="space-y-3">
              <label className="text-sm font-semibold text-zinc-800 dark:text-zinc-300 font-semibold">
                Genre
              </label>
              <div className="flex flex-wrap gap-2">
                {genres.map((g) => (
                  <button
                    key={g}
                    onClick={() => updateProject({ genre: g })}
                    className={`px-3 py-1.5 rounded-full text-sm transition-all border ${
                      project.genre === g
                        ? "bg-blue-600 border-0 text-white shadow-md shadow-blue-500/20"
                        : "bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-white/5 text-zinc-700 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 font-medium"
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-semibold text-zinc-800 dark:text-zinc-300 font-semibold">
                Content Language
              </label>
              <div className="flex flex-wrap gap-2">
                {["English", "Indonesian", "Japanese", "Korean"].map((lang) => (
                  <button
                    key={lang}
                    onClick={() => updateProject({ language: lang })}
                    className={`px-3 py-1.5 rounded-full text-sm transition-all border ${
                      project.language === lang
                        ? "bg-white dark:bg-white text-zinc-900 font-semibold shadow-md"
                        : "bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-white/5 text-zinc-700 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 font-medium"
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 md:col-span-2">
              <label className="text-sm font-semibold text-zinc-800 dark:text-zinc-300 font-semibold">
                Aspect Ratio / Layout
              </label>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: "16:9 (Landscape)", val: "16:9" },
                  { label: "9:16 (Portrait / Reels)", val: "9:16" },
                  { label: "1:1 (Square)", val: "1:1" },
                ].map((ar) => (
                  <button
                    key={ar.val}
                    onClick={() => updateProject({ aspectRatio: ar.val })}
                    className={`px-3 py-1.5 rounded-full text-sm transition-all border ${
                      project.aspectRatio === ar.val
                        ? "bg-white dark:bg-white text-zinc-900 font-semibold shadow-md"
                        : "bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-white/5 text-zinc-700 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 font-medium"
                    }`}
                  >
                    {ar.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-black/5 dark:border-white/10">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <label className="text-sm font-semibold text-zinc-800 dark:text-zinc-300 font-semibold pr-4">
                Logline (The Hook)
              </label>
              <Button
                variant="outline"
                size="sm"
                onClick={handleGenerateLogline}
                disabled={generatingLogline || !project.name}
                className="h-8 border-indigo-500/30 text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 hover:bg-indigo-500/10 bg-zinc-50 dark:bg-black/20 border border-zinc-200 dark:border-white/10 text-zinc-900 dark:text-zinc-100"
              >
                {generatingLogline ? (
                  <Loader2 className="w-3 h-3 mr-2 animate-spin" />
                ) : (
                  <Sparkles className="w-3 h-3 mr-2" />
                )}
                Auto-Generate from Title
              </Button>
            </div>
            <Textarea
              value={project.logline}
              onChange={(e) => updateProject({ logline: e.target.value })}
              rows={3}
              placeholder="In a world where... one person must... before it's too late."
              className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 resize-none text-base p-4 focus-visible:ring-indigo-500/50 dark:focus-visible:ring-indigo-500/50 text-zinc-900 dark:text-zinc-100 transition-shadow"
            />
          </div>

          <div className="space-y-3 pt-4 border-t border-black/5 dark:border-white/10">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <label className="text-sm font-semibold text-zinc-800 dark:text-zinc-300 font-semibold pr-4">
                Story (Synopsis)
              </label>
              <Button
                variant="outline"
                size="sm"
                onClick={handleGenerateStory}
                disabled={generatingStory || !project.logline}
                className="h-8 border-indigo-500/30 text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 hover:bg-indigo-500/10 bg-zinc-50 dark:bg-black/20 border border-zinc-200 dark:border-white/10 text-zinc-900 dark:text-zinc-100"
              >
                {generatingStory ? (
                  <Loader2 className="w-3 h-3 mr-2 animate-spin" />
                ) : (
                  <Sparkles className="w-3 h-3 mr-2" />
                )}
                Auto-Generate from Logline
              </Button>
            </div>
            <Textarea
              value={project.story || ""}
              onChange={(e) => updateProject({ story: e.target.value })}
              rows={8}
              placeholder="Act 1... Act 2... Act 3..."
              className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 resize-none text-base p-4 focus-visible:ring-indigo-500/50 dark:focus-visible:ring-indigo-500/50 text-zinc-900 dark:text-zinc-100 transition-shadow"
            />
          </div>
        </div>
      </div>

      {/* Cinematography & Style Section */}
      <div className="bg-white dark:bg-[#1C1C21] border border-zinc-200 dark:border-white/10 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-6 bg-indigo-50/50 dark:bg-[#1C1C21] border-b border-zinc-200 dark:border-white/10">
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-white font-semibold flex items-center gap-2">
            <Film className="w-5 h-5 text-emerald-400" />
            Cinematography & Style
          </h2>
          <p className="text-sm text-zinc-700 dark:text-zinc-400 font-medium mt-1">
            Select the visual aesthetic and camera direction for your scenes.
          </p>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {styles.map((s) => {
              const isActive = project.style === s.val;
              return (
                <div
                  key={s.label}
                  onClick={() => updateProject({ style: s.val })}
                  className={`p-4 rounded-xl cursor-pointer border transition-all ${
                    isActive
                      ? "bg-emerald-50 dark:bg-emerald-500/10 border-emerald-500/50 text-zinc-900 dark:text-white font-semibold "
                      : "bg-zinc-50 dark:bg-black/20 border border-zinc-200 dark:border-white/10 text-zinc-700 dark:text-zinc-400 font-medium hover:border-black/5 dark:border-white/20 hover:text-zinc-900 dark:hover:text-white rounded-2xl transition-all"
                  }`}
                >
                  <div className="font-semibold mb-1 text-zinc-900 font-semibold">
                    {s.label}
                  </div>
                  <div
                    className={`text-xs ${isActive ? "text-emerald-200/80" : "text-zinc-600 font-semibold"}`}
                  >
                    {s.desc}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="space-y-3 pt-4 border-t border-black/5 dark:border-white/10">
            <label className="text-sm font-semibold text-zinc-800 dark:text-zinc-300 font-semibold">
              Custom Style Override
            </label>
            <p className="text-xs text-zinc-600 font-semibold leading-relaxed max-w-2xl">
              Modify the prompt below to fine-tune your visual style. This exact
              string will be prepended to all image and video generation
              prompts.
            </p>
            <Textarea
              value={project.style}
              onChange={(e) => updateProject({ style: e.target.value })}
              rows={3}
              className="bg-zinc-50 dark:bg-black/20 border border-zinc-200 dark:border-white/10 text-zinc-900 dark:text-zinc-100 resize-none text-sm font-mono text-emerald-400/80 p-4 focus-visible:ring-emerald-500"
              placeholder="e.g. Cinematic realistic film, 35mm lens, 8k resolution..."
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function CharactersTab({ project }: { project: Project }) {
  const { addCharacter, updateCharacter, deleteCharacter } = useStore();
  const [generatingFor, setGeneratingFor] = useState<string | null>(null);
  const [extracting, setExtracting] = useState(false);

  const roles = [
    "Lead Protagonist",
    "Main Antagonist",
    "Mentor",
    "Sidekick",
    "Love Interest",
    "Comic Relief",
    "Supporting",
  ];

  const handleExtractCharacters = async () => {
    if (!project.logline) return;
    setExtracting(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "extract-characters",
          payload: {
            logline: project.logline,
            genre: project.genre,
            language: project.language,
          },
        }),
      });
      const data = await res.json();
      if (Array.isArray(data)) {
        data.forEach((char) => {
          addCharacter(project.id, {
            name: char.name || "",
            role: char.role || "Supporting",
            description: char.description || "",
            appearancePrompt: char.appearancePrompt || "",
          });
        });
      }
    } catch (error) {
      console.error(error);
    } finally {
      setExtracting(false);
    }
  };

  const handleGeneratePersona = async (char: Character) => {
    if (!char.name) return;
    setGeneratingFor(char.id);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "persona",
          payload: {
            name: char.name,
            baseDescription: char.description || "A mysterious new character.",
            genre: project.genre,
            style: project.style,
            language: project.language,
            aspectRatio: project.aspectRatio,
          },
        }),
      });
      const data = await res.json();
      if (data.role || data.description || data.appearancePrompt) {
        updateCharacter(project.id, char.id, {
          role: data.role || char.role,
          description: data.description || char.description,
          appearancePrompt: data.appearancePrompt || char.appearancePrompt,
        });
      }
    } catch (error) {
      console.error(error);
    } finally {
      setGeneratingFor(null);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-white font-semibold">
            Cast list & Personas
          </h2>
          <p className="text-sm text-zinc-600 font-semibold mt-1">
            Define your cast with minimal input, let AI generate the full
            personas.
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            disabled={extracting || !project.logline}
            onClick={handleExtractCharacters}
            className="bg-blue-600 border-0 ring-1 ring-black/5 dark:ring-white/10 shadow-xl shadow-black/5 text-white hover:-translate-y-1 hover:shadow-2xl transition-all text-zinc-900 dark:text-white font-semibold border-0"
          >
            {extracting ? (
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4 mr-2" />
            )}
            Auto-Extract from Story
          </Button>
          <Button
            onClick={() =>
              addCharacter(project.id, {
                name: "New Character",
                role: "Lead Protagonist",
              })
            }
            className="bg-red-600 hover:bg-red-700 border-0"
          >
            <Plus className="w-4 h-4 mr-2" /> Add Character
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {project.characters.map((char) => (
          <div
            key={char.id}
            className="bg-white dark:bg-[#1C1C21] border border-zinc-200 dark:border-white/10 rounded-2xl shadow-sm p-5 relative overflow-hidden group"
          >
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button
                variant="ghost"
                size="icon"
                className="text-red-500 hover:text-red-400 hover:bg-indigo-50/50 dark:bg-[#1C1C21] border-b border-zinc-200 dark:border-white/5"
                onClick={() => deleteCharacter(project.id, char.id)}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
            <div className="grid md:grid-cols-[300px_1fr] gap-8">
              <div className="space-y-5">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-zinc-600 dark:text-zinc-400 font-medium tracking-wider uppercase uppercase tracking-wider">
                    Name
                  </label>
                  <Input
                    value={char.name}
                    onChange={(e) =>
                      updateCharacter(project.id, char.id, {
                        name: e.target.value,
                      })
                    }
                    className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 text-zinc-900 dark:text-zinc-100 font-semibold text-lg h-12 px-4 focus-visible:ring-indigo-500/50 transition-shadow"
                    placeholder="e.g. John Doe"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-zinc-600 dark:text-zinc-400 font-medium tracking-wider uppercase uppercase tracking-wider">
                    Role
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {roles.map((r) => (
                      <button
                        key={r}
                        onClick={() =>
                          updateCharacter(project.id, char.id, { role: r })
                        }
                        className={`px-2 py-1 rounded text-[11px] font-medium transition-colors border ${
                          char.role === r
                            ? "bg-zinc-200 text-zinc-900 border-zinc-200"
                            : "bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-white/5 text-zinc-700 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 font-medium"
                        }`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                  {/* Fallback custom input if none matches */}
                  {!roles.includes(char.role) && char.role !== "" && (
                    <Input
                      value={char.role}
                      onChange={(e) =>
                        updateCharacter(project.id, char.id, {
                          role: e.target.value,
                        })
                      }
                      className="h-8 text-xs bg-zinc-50 dark:bg-black/20 border border-zinc-200 dark:border-white/10 text-zinc-900 dark:text-zinc-100 mt-2"
                      placeholder="Custom role..."
                    />
                  )}
                </div>

                <Button
                  disabled={generatingFor === char.id || !char.name}
                  onClick={() => handleGeneratePersona(char)}
                  className="w-full bg-zinc-200/50 dark:bg-[#121214]/50 text-zinc-900 font-semibold hover:bg-black/10 hover:text-zinc-900 dark:hover:text-white hover:text-zinc-900 dark:hover:text-white font-semibold"
                >
                  {generatingFor === char.id ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <Sparkles className="w-4 h-4 mr-2 text-indigo-400" />
                  )}
                  {generatingFor === char.id
                    ? "Generating Persona..."
                    : "Generate AI Persona"}
                </Button>
              </div>

              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-zinc-600 dark:text-zinc-400 font-medium tracking-wider uppercase uppercase tracking-wider text-emerald-500/80 line-clamp-1 flex items-center gap-2">
                    <Wand2 className="w-3 h-3 text-emerald-500" />{" "}
                    Auto-Generated Background & Personality
                  </label>
                  <Textarea
                    value={char.description}
                    onChange={(e) =>
                      updateCharacter(project.id, char.id, {
                        description: e.target.value,
                      })
                    }
                    className="bg-zinc-50 dark:bg-black/20 border border-zinc-200 dark:border-white/10 text-zinc-900 dark:text-zinc-100 min-h-[100px] text-sm text-zinc-800 dark:text-zinc-300 font-semibold"
                    placeholder="Let AI generate the full backstory, or write a rough idea here..."
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-zinc-600 dark:text-zinc-400 font-medium tracking-wider uppercase uppercase tracking-wider flex items-center gap-2 text-emerald-500/80">
                    <ImageIcon className="w-3 h-3 text-emerald-500" />{" "}
                    Auto-Generated Appearance (Prompt)
                  </label>
                  <Textarea
                    value={char.appearancePrompt}
                    onChange={(e) =>
                      updateCharacter(project.id, char.id, {
                        appearancePrompt: e.target.value,
                      })
                    }
                    className="bg-zinc-50 dark:bg-black/20 border border-zinc-200 dark:border-white/10 text-zinc-900 dark:text-zinc-100 min-h-[80px] font-mono text-xs text-zinc-700 dark:text-zinc-400 font-medium focus-visible:ring-indigo-500"
                    placeholder="Detailed physical description for image generators... AI will fill this."
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-zinc-600 dark:text-zinc-400 font-medium tracking-wider uppercase uppercase tracking-wider flex items-center gap-2 text-indigo-500/80">
                    <ImageIcon className="w-3 h-3 text-indigo-500" /> Custom
                    Appearance Override
                  </label>
                  <Textarea
                    value={char.customAppearancePrompt || ""}
                    onChange={(e) =>
                      updateCharacter(project.id, char.id, {
                        customAppearancePrompt: e.target.value,
                      })
                    }
                    className="bg-zinc-50 dark:bg-black/20 border border-zinc-200 dark:border-white/10 text-zinc-900 dark:text-zinc-100 min-h-[60px] font-mono text-xs text-zinc-700 dark:text-zinc-400 font-medium focus-visible:ring-indigo-500"
                    placeholder="Override the AI-generated appearance..."
                  />
                  <p className="text-[10px] text-zinc-500 font-semibold">
                    If provided, this prompt will be used instead of the
                    auto-generated appearance when creating scene descriptions.
                  </p>
                </div>

                <div className="space-y-1 pt-2 border-t border-black/5 dark:border-white/10">
                  <label className="text-xs font-semibold text-zinc-600 dark:text-zinc-400 font-medium tracking-wider uppercase uppercase tracking-wider flex items-center gap-2">
                    <Upload className="w-3 h-3" /> Custom Character Ref Image
                  </label>
                  <p className="text-[10px] text-zinc-600 font-semibold mb-2">
                    Upload a reference image to use in scene generation prompts.
                  </p>

                  {char.referenceImage ? (
                    <div className="relative w-24 h-24 rounded-lg overflow-hidden border border-black/5 dark:border-white/10 group">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={char.referenceImage}
                        alt="Ref"
                        className="w-full h-full object-cover"
                      />
                      <button
                        onClick={() =>
                          updateCharacter(project.id, char.id, {
                            referenceImage: undefined,
                          })
                        }
                        className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-zinc-900 dark:text-white font-semibold hover:text-red-400"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="relative">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;

                          const reader = new FileReader();
                          reader.onloadend = () => {
                            if (typeof reader.result === "string") {
                              // Downscale to avoid huge base64
                              const img = new Image();
                              img.onload = () => {
                                const canvas = document.createElement("canvas");
                                const ctx = canvas.getContext("2d");
                                const MAX_WIDTH = 256;
                                let width = img.width;
                                let height = img.height;

                                if (width > MAX_WIDTH) {
                                  height *= MAX_WIDTH / width;
                                  width = MAX_WIDTH;
                                }

                                canvas.width = width;
                                canvas.height = height;
                                ctx?.drawImage(img, 0, 0, width, height);
                                const dataUrl = canvas.toDataURL(
                                  "image/jpeg",
                                  0.8,
                                );
                                updateCharacter(project.id, char.id, {
                                  referenceImage: dataUrl,
                                });
                              };
                              img.src = reader.result;
                            }
                          };
                          reader.readAsDataURL(file);
                        }}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        title="Upload reference image"
                      />
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full bg-zinc-50 dark:bg-black/20 border border-dashed border-zinc-300 dark:border-white/10 text-zinc-700 dark:text-zinc-400 font-medium font-medium hover:text-zinc-900 dark:hover:text-white font-semibold hover:border-zinc-500 pointer-events-none"
                      >
                        <Plus className="w-3 h-3 mr-2" /> Upload Image
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
        {project.characters.length === 0 && (
          <div className="text-center py-16 bg-zinc-50 dark:bg-black/20 border border-zinc-200 dark:border-white/10 text-zinc-900 dark:text-zinc-100 rounded-2xl border border-dashed border-zinc-300 dark:border-white/20">
            <Users className="w-8 h-8 text-zinc-700 mx-auto mb-3" />
            <p className="text-zinc-700 dark:text-zinc-400 font-medium font-medium">
              No characters added yet.
            </p>
            <p className="text-zinc-600 text-sm mt-1 mb-4">
              Add a cast to help AI write better scenes and accurate visual
              prompts.
            </p>
            <Button
              onClick={() =>
                addCharacter(project.id, {
                  name: "Protagonist",
                  role: "Lead Protagonist",
                })
              }
              className="bg-zinc-200/50 dark:bg-[#121214]/50 hover:bg-black/10 hover:text-zinc-900 dark:hover:text-white text-zinc-900 dark:text-white font-semibold"
            >
              <Plus className="w-4 h-4 mr-2" /> Add First Character
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

function ScenesTab({ project }: { project: Project }) {
  const { addScene, updateScene, deleteScene } = useStore();
  const [extracting, setExtracting] = useState(false);
  const [generatingSceneIds, setGeneratingSceneIds] = useState<Set<string>>(
    new Set(),
  );
  const [isProcessingBackground, setIsProcessingBackground] = useState(false);
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");

  // Group by acts
  const acts = Array.from(new Set(project.scenes.map((s) => s.act))).sort(
    (a, b) => a - b,
  );
  if (acts.length === 0) acts.push(1);

  const handleExtractScenes = async () => {
    if (!project.story) return;
    setExtracting(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "extract-scenes",
          payload: {
            story: project.story,
            genre: project.genre,
            language: project.language,
          },
        }),
      });
      const data = await res.json();
      if (Array.isArray(data)) {
        data.forEach((sceneData) => {
          addScene(project.id, sceneData.act || 1, {
            setting: sceneData.setting,
            storyBeat: sceneData.storyBeat,
          });
        });
      }
    } catch (error) {
      console.error(error);
    } finally {
      setExtracting(false);
    }
  };

  const handleGenerateMissing = async () => {
    const missingScenes = project.scenes.filter(
      (s) => !s.description && !s.imagePrompt && s.storyBeat,
    );
    if (missingScenes.length === 0) return;

    setIsProcessingBackground(true);

    for (const scene of missingScenes) {
      setGeneratingSceneIds((prev) => new Set(prev).add(scene.id));

      try {
        const charInfo = project.characters
          .map(
            (c) =>
              `${c.name} (${c.role}): ${c.customAppearancePrompt || c.appearancePrompt}`,
          )
          .join(" | ");

        const res = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "scene",
            payload: {
              storyBeat: scene.storyBeat,
              act: scene.act,
              sequence: scene.sequence,
              setting: scene.setting,
              projectLogline: project.logline,
              projectStyle: project.style,
              charactersInfo: charInfo,
              language: project.language,
              aspectRatio: project.aspectRatio,
            },
          }),
        });
        const data = await res.json();

        updateScene(project.id, scene.id, {
          description: data.description || scene.description,
          narration: data.narration || scene.narration,
          imagePrompt: data.imagePrompt || scene.imagePrompt,
          videoPrompt: data.videoPrompt || scene.videoPrompt,
        });
      } catch (error) {
        console.error("Background processing error", error);
      } finally {
        setGeneratingSceneIds((prev) => {
          const next = new Set(prev);
          next.delete(scene.id);
          return next;
        });
      }
    }

    setIsProcessingBackground(false);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white pb-1">
            Storyboard & Script
          </h2>
          <p className="text-sm text-zinc-600 font-medium">
            AI generated scenes with dialogue and visual prompts.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {/* View Toggle */}
          <div className="flex items-center bg-zinc-200/50 dark:bg-[#121214]/50 p-1 rounded-lg mr-2 border border-black/5 dark:border-white/10">
            <button
              onClick={() => setViewMode("list")}
              className={`p-1.5 rounded-md transition-all ${viewMode === "list" ? "bg-white dark:bg-zinc-700 shadow-sm text-zinc-900 dark:text-white" : "text-zinc-500 hover:text-zinc-900 dark:hover:text-white"}`}
            >
              <List className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("grid")}
              className={`p-1.5 rounded-md transition-all ${viewMode === "grid" ? "bg-white dark:bg-zinc-700 shadow-sm text-zinc-900 dark:text-white" : "text-zinc-500 hover:text-zinc-900 dark:hover:text-white"}`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>

          {project.scenes.some(
            (s) => !s.description && !s.imagePrompt && s.storyBeat,
          ) && (
            <Button
              disabled={isProcessingBackground}
              onClick={handleGenerateMissing}
              className="bg-emerald-500 hover:bg-emerald-600 border-0 text-white font-bold"
            >
              {isProcessingBackground ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Wand2 className="w-4 h-4 mr-2" />
              )}
              Generate Missing
            </Button>
          )}
          <Button
            disabled={extracting || !project.story}
            onClick={handleExtractScenes}
            className="bg-[#5B21B6] hover:bg-[#4C1D95] border-0 text-white font-bold"
          >
            {extracting ? (
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4 mr-2" />
            )}
            Extract From Story
          </Button>
        </div>
      </div>

      <div className="space-y-12">
        {acts.map((actNum) => (
          <div key={actNum} className="space-y-4">
            <div className="flex items-center justify-between border-b-2 border-zinc-200 dark:border-white/5 pb-2">
              <h3 className="text-xl font-bold flex items-center gap-3 text-zinc-900 dark:text-white">
                <span className="text-indigo-600 dark:text-indigo-400">
                  ACT {actNum}
                </span>
                <span className="text-sm font-medium text-zinc-500 bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded-full">
                  {actNum === 1
                    ? "Setup & Inciting Incident"
                    : actNum === 2
                      ? "Rising Action & Confrontation"
                      : "Climax & Resolution"}
                </span>
              </h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => addScene(project.id, actNum)}
                className="text-xs font-bold bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-700"
              >
                <Plus className="w-3 h-3 justify-center mr-1" /> Add Scene
              </Button>
            </div>

            {project.scenes.filter((s) => s.act === actNum).length === 0 ? (
              <p className="text-zinc-500 text-sm font-medium p-4 bg-zinc-50 dark:bg-[#121214]/50 rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700 text-center">
                No scenes yet in Act {actNum}.
              </p>
            ) : viewMode === "list" ? (
              <div className="space-y-6">
                {project.scenes
                  .filter((s) => s.act === actNum)
                  .sort((a, b) => a.sequence - b.sequence)
                  .map((scene, i) => (
                    <SceneEditor
                      key={scene.id}
                      scene={scene}
                      project={project}
                      index={i}
                      totalInAct={
                        project.scenes.filter((s) => s.act === actNum).length
                      }
                      onUpdate={(data) =>
                        updateScene(project.id, scene.id, data)
                      }
                      onDelete={() => deleteScene(project.id, scene.id)}
                      isGeneratingExt={generatingSceneIds.has(scene.id)}
                    />
                  ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {project.scenes
                  .filter((s) => s.act === actNum)
                  .sort((a, b) => a.sequence - b.sequence)
                  .map((scene) => (
                    <GridSceneCard
                      key={scene.id}
                      scene={scene}
                      project={project}
                      onUpdate={(data) =>
                        updateScene(project.id, scene.id, data)
                      }
                      onDelete={() => deleteScene(project.id, scene.id)}
                      isGeneratingExt={generatingSceneIds.has(scene.id)}
                    />
                  ))}
              </div>
            )}
          </div>
        ))}
        {project.scenes.length > 0 && (
          <div className="pt-4 flex justify-center">
            <Button
              onClick={() => addScene(project.id, Math.max(...acts, 1) + 1)}
              className="bg-[#5B21B6] hover:bg-[#4C1D95] border-0 text-white font-bold"
            >
              <Plus className="w-4 h-4 mr-2" /> Add New Act
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

function GridSceneCard({
  scene,
  project,
  onUpdate,
  onDelete,
  isGeneratingExt,
}: {
  scene: Scene;
  project: Project;
  onUpdate: (data: Partial<Scene>) => void;
  onDelete: () => void;
  isGeneratingExt?: boolean;
}) {
  return (
    <div
      className={`flex flex-col bg-white dark:bg-[#18181b] border ${isGeneratingExt ? "border-indigo-500 shadow-indigo-500/20 shadow-xl" : "border-zinc-200 dark:border-white/5 shadow-sm"} rounded-xl overflow-hidden group transition-all`}
    >
      {/* Cover Image */}
      <div className="aspect-video bg-zinc-100 dark:bg-[#121214] relative flex flex-col justify-center items-center">
        {scene.imagePrompt ? (
          <img
            src={`https://image.pollinations.ai/prompt/${encodeURIComponent(scene.imagePrompt)}?width=600&height=338&nologo=true&seed=42`}
            alt="Scene Preview"
            className={`w-full h-full object-cover ${isGeneratingExt ? "opacity-50" : ""}`}
            loading="lazy"
          />
        ) : (
          <div className="flex flex-col items-center justify-center p-4 text-center">
            {isGeneratingExt ? (
              <Loader2 className="w-8 h-8 text-indigo-500 animate-spin mb-2" />
            ) : (
              <ImageIcon className="w-8 h-8 text-zinc-400 mb-2" />
            )}
            <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">
              {isGeneratingExt ? "Generating..." : "No Image"}
            </span>
          </div>
        )}

        {/* overlay stats */}
        <div className="absolute top-2 left-2 flex gap-1">
          <span className="bg-black/70 backdrop-blur-md text-white text-[10px] uppercase font-bold px-2 py-0.5 rounded">
            Seq {scene.sequence}
          </span>
          {scene.setting && (
            <span className="bg-white/90 text-black text-[10px] font-bold px-2 py-0.5 rounded shadow-sm line-clamp-1 max-w-[120px] truncate">
              {scene.setting}
            </span>
          )}
        </div>

        {/* actions overlay */}
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={onDelete}
            className="bg-black/70 hover:bg-red-600 text-white p-1.5 rounded-md transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col space-y-3">
        <Textarea
          value={scene.storyBeat}
          onChange={(e) => onUpdate({ storyBeat: e.target.value })}
          className="text-sm font-medium bg-transparent border-none p-0 focus-visible:ring-0 shadow-none resize-none leading-relaxed text-zinc-800 dark:text-zinc-200 placeholder:text-zinc-400 line-clamp-3 min-h-[60px]"
          placeholder="What happens in this scene?"
        />
      </div>
    </div>
  );
}

function SceneEditor({
  scene,
  project,
  index,
  totalInAct,
  onUpdate,
  onDelete,
  isGeneratingExt,
}: {
  scene: Scene;
  project: Project;
  index: number;
  totalInAct: number;
  onUpdate: (data: Partial<Scene>) => void;
  onDelete: () => void;
  isGeneratingExt?: boolean;
}) {
  const [generatingLocal, setGeneratingLocal] = useState<string | false>(false);
  const generating = generatingLocal || isGeneratingExt;
  const [justCompleted, setJustCompleted] = useState(false);

  const environments = [
    "INT. HOUSE - DAY",
    "EXT. STREET - NIGHT",
    "INT. OFFICE - DAY",
    "EXT. WILDERNESS - DAY",
    "INT. VEHICLE - NIGHT",
  ];

  const handleGenerate = async (
    target: "all" | "scene" | "imagePrompt" | "videoPrompt" = "all",
  ) => {
    setGeneratingLocal(target === "all" ? "all" : target);
    setJustCompleted(false);
    try {
      const charInfo = project.characters
        .map((c) => {
          let info = `${c.name} (${c.role}): ${c.customAppearancePrompt || c.appearancePrompt}`;
          if (c.referenceImage) info += ` [Ref Image URL: ${c.referenceImage}]`;
          return info;
        })
        .join(" | ");

      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "scene",
          target,
          payload: {
            storyBeat: scene.storyBeat,
            act: scene.act,
            sequence: scene.sequence,
            setting: scene.setting,
            projectLogline: project.logline,
            projectStyle: project.style,
            charactersInfo: charInfo,
            language: project.language,
            aspectRatio: project.aspectRatio,
            currentDescription: scene.description,
            currentNarration: scene.narration,
            currentImagePrompt: scene.imagePrompt,
            currentVideoPrompt: scene.videoPrompt,
          },
        }),
      });
      const data = await res.json();

      const updates: Partial<Scene> = {};

      if (target === "all" || target === "scene") {
        if (data.description) updates.description = data.description;
        if (data.narration) updates.narration = data.narration;
        if (data.dialogue) updates.dialogue = data.dialogue;
      }

      if (target === "all" || target === "imagePrompt") {
        let finalImagePrompt = data.imagePrompt || scene.imagePrompt;
        if (finalImagePrompt) {
          const mentionedImages = project.characters
            .filter(
              (c) =>
                c.referenceImage &&
                (finalImagePrompt
                  .toLowerCase()
                  .includes(c.name.toLowerCase()) ||
                  (data.description &&
                    data.description
                      .toLowerCase()
                      .includes(c.name.toLowerCase()))),
            )
            .map((c) => c.referenceImage);
          if (mentionedImages.length > 0) {
            finalImagePrompt = `${mentionedImages.join(" ")} ${finalImagePrompt}`;
          }
        }
        if (finalImagePrompt) updates.imagePrompt = finalImagePrompt;
      }

      if (target === "all" || target === "videoPrompt") {
        if (data.videoPrompt) updates.videoPrompt = data.videoPrompt;
      }

      onUpdate(updates);

      setJustCompleted(true);
      setTimeout(() => setJustCompleted(false), 2500);
    } catch (error) {
      console.error(error);
    } finally {
      setGeneratingLocal(false);
    }
  };

  return (
    <motion.div
      initial={false}
      animate={{
        borderColor: generating
          ? "rgba(79, 70, 229, 0.5)"
          : justCompleted
            ? "rgba(16, 185, 129, 0.5)"
            : "rgba(39, 39, 42, 0.1)",
        boxShadow: generating
          ? "0 0 15px rgba(79, 70, 229, 0.2)"
          : justCompleted
            ? "0 0 15px rgba(16, 185, 129, 0.2)"
            : "0 2px 8px rgba(0,0,0,0.04)",
      }}
      transition={{ duration: 0.3 }}
      className="bg-white dark:bg-[#1C1C21] border border-zinc-200 dark:border-white/10 rounded-2xl shadow-sm overflow-hidden group relative"
    >
      {/* Scene Header */}
      <div
        className={`p-5 flex flex-col md:flex-row items-start gap-5 transition-colors ${generating ? "bg-indigo-50 dark:bg-indigo-500/5" : justCompleted ? "bg-emerald-50 dark:bg-emerald-500/5" : "bg-white dark:bg-[#18181b]"}`}
      >
        <div className="w-16 h-16 rounded-xl border border-zinc-200 dark:border-white/10 shadow-sm flex flex-col items-center justify-center shrink-0 bg-zinc-50 dark:bg-[#121214] overflow-hidden">
          <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest bg-zinc-200 dark:bg-white/5 w-full text-center py-1">
            Seq
          </span>
          <span className="flex-1 flex items-center justify-center text-xl font-bold text-zinc-900 dark:text-white leading-none">
            {scene.sequence}
          </span>
        </div>

        <div className="flex-1 space-y-3 w-full">
          {/* Setting Selectors */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <Input
              value={scene.setting}
              onChange={(e) => onUpdate({ setting: e.target.value })}
              className="h-10 bg-white dark:bg-[#202024] border-zinc-200 dark:border-white/5 text-sm font-bold uppercase tracking-wide focus-visible:ring-2 focus-visible:ring-indigo-500 text-zinc-900 dark:text-white sm:max-w-xs shadow-sm"
              placeholder="e.g. INT. COFFEE SHOP - DAY"
            />
            <div className="flex flex-wrap gap-1.5 hidden sm:flex">
              {environments.map((env) => (
                <button
                  key={env}
                  onClick={() => onUpdate({ setting: env })}
                  className="px-2.5 py-1 bg-zinc-100 dark:bg-white/5 border border-transparent hover:border-zinc-300 dark:hover:border-zinc-600 text-[10px] text-zinc-600 dark:text-zinc-300 font-bold rounded-md transition-colors whitespace-nowrap"
                >
                  {env}
                </button>
              ))}
            </div>
          </div>

          <Textarea
            value={scene.storyBeat}
            onChange={(e) => onUpdate({ storyBeat: e.target.value })}
            className="min-h-[60px] text-base bg-zinc-50/50 dark:bg-[#202024]/50 border border-zinc-200 dark:border-white/5 focus-visible:ring-2 focus-visible:ring-indigo-500 text-zinc-800 dark:text-zinc-200 font-medium resize-none placeholder:text-zinc-400"
            placeholder="Short idea what happens here... (e.g. John discovers the alien artifact. He is terrified.)"
          />
        </div>

        <div className="shrink-0 flex flex-col md:flex-row items-center gap-2 w-full md:w-auto h-full justify-between">
          <div className="flex md:flex-col gap-2 w-full">
            <div className="relative w-full flex">
              <Button
                disabled={generating !== false || !scene.storyBeat}
                onClick={() => handleGenerate("all")}
                className={`flex-1 h-10 px-4 transition-all relative overflow-hidden rounded-r-none ${
                  justCompleted
                    ? "bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
                    : generating
                      ? "bg-indigo-700 text-white font-bold "
                      : "bg-[#5B21B6] text-white hover:bg-[#4C1D95] font-semibold"
                }`}
              >
                {generating === "all" && (
                  <motion.div
                    className="absolute inset-0 bg-white/20"
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{
                      repeat: Infinity,
                      duration: 1.5,
                      ease: "linear",
                    }}
                  />
                )}
                <div className="relative flex items-center justify-center">
                  {generating === "all" ? (
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  ) : justCompleted ? (
                    <Check className="w-4 h-4 mr-2" />
                  ) : (
                    <Wand2 className="w-4 h-4 mr-2" />
                  )}
                  <span>
                    {generating === "all"
                      ? "Generating..."
                      : justCompleted
                        ? "Complete!"
                        : "Auto-Generate"}
                  </span>
                </div>
              </Button>

              {/* Custom Dropdown Trigger */}
              <div className="relative group">
                <Button
                  disabled={generating !== false || !scene.storyBeat}
                  className={`h-10 px-2 rounded-l-none border-l border-white/20 ${
                    justCompleted
                      ? "bg-emerald-600 hover:bg-emerald-700"
                      : generating
                        ? "bg-indigo-700"
                        : "bg-[#5B21B6] hover:bg-[#4C1D95]"
                  }`}
                >
                  <ChevronDown className="w-4 h-4 text-white" />
                </Button>
                {/* Dropdown Menu */}
                <div className="absolute right-0 top-full mt-1 w-48 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg shadow-xl opacity-0 invisible group-focus-within:opacity-100 group-focus-within:visible group-hover:opacity-100 group-hover:visible transition-all z-20 overflow-hidden">
                  <button
                    disabled={generating !== false}
                    onClick={() => handleGenerate("scene")}
                    className="w-full text-left px-4 py-2 text-sm text-zinc-900 dark:text-white font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-700 disabled:opacity-50"
                  >
                    Step 1: Action & Dialog
                  </button>
                  <button
                    disabled={generating !== false}
                    onClick={() => handleGenerate("imagePrompt")}
                    className="w-full text-left px-4 py-2 text-sm text-zinc-900 dark:text-white font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-700 disabled:opacity-50 border-t border-zinc-100 dark:border-zinc-700"
                  >
                    Step 2: Image Prompt
                  </button>
                  <button
                    disabled={generating !== false}
                    onClick={() => handleGenerate("videoPrompt")}
                    className="w-full text-left px-4 py-2 text-sm text-zinc-900 dark:text-white font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-700 disabled:opacity-50 border-t border-zinc-100 dark:border-zinc-700"
                  >
                    Step 3: Video Prompt
                  </button>
                </div>
              </div>
            </div>

            <Button
              variant="ghost"
              size="sm"
              onClick={onDelete}
              className="w-full md:w-auto h-10 bg-zinc-100 dark:bg-white/5 hover:bg-red-50 dark:hover:bg-red-500/10 hover:text-red-500 text-zinc-500 dark:text-zinc-400 dark:hover:text-red-400 border border-transparent dark:border-white/5"
            >
              <Trash2 className="w-4 h-4 md:mr-2" />
              <span className="md:hidden">Delete</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Generated Content Body */}
      <AnimatePresence>
        {(scene.description || scene.imagePrompt || generating) && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className={`grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-zinc-200 dark:divide-white/5 border-t border-zinc-200 dark:border-white/5 overflow-hidden bg-white dark:bg-[#18181b] ${generating ? "animate-pulse pointer-events-none opacity-50" : ""}`}
          >
            {/* Left: Script */}
            <div className="p-6 space-y-8 bg-zinc-50 dark:bg-[#121214]/40">
              <div className="space-y-3">
                <label className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest flex items-center gap-2">
                  <Play className="w-3 h-3" /> The Action
                </label>
                {generating && !scene.description ? (
                  <div className="space-y-3 pt-2">
                    <div className="h-3 bg-zinc-200 dark:bg-zinc-800 rounded-full w-full"></div>
                    <div className="h-3 bg-zinc-200 dark:bg-zinc-800 rounded-full w-5/6"></div>
                    <div className="h-3 bg-zinc-200 dark:bg-zinc-800 rounded-full w-4/6"></div>
                  </div>
                ) : (
                  <Textarea
                    value={scene.description}
                    onChange={(e) => onUpdate({ description: e.target.value })}
                    className="bg-white dark:bg-zinc-800 border bg-white dark:bg-[#262628] dark:border-white/5 p-4 rounded-xl shadow-sm focus:ring-2 focus:ring-emerald-500 transition-all text-sm leading-relaxed text-zinc-900 dark:text-zinc-100 font-medium min-h-[120px] resize-none"
                    placeholder="Describe the action and setting here..."
                  />
                )}
              </div>

              <div className="space-y-3 pt-6 border-t border-dashed border-zinc-300 dark:border-white/10">
                <label className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest flex items-center gap-2">
                  💬 Dialogue
                </label>
                {generating && !scene.dialogue && !scene.narration ? (
                  <div className="space-y-3 pt-2">
                    <div className="h-3 bg-[#e0e7ff] dark:bg-blue-900/40 rounded-full w-3/4 mx-auto"></div>
                    <div className="h-3 bg-[#e0e7ff] dark:bg-blue-900/40 rounded-full w-2/3 mx-auto"></div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <Textarea
                      value={scene.dialogue || ""}
                      onChange={(e) => onUpdate({ dialogue: e.target.value })}
                      className="bg-blue-50 dark:bg-blue-500/10 border-none p-4 rounded-xl focus:ring-2 focus:ring-blue-500 transition-all text-sm leading-relaxed text-zinc-900 dark:text-zinc-100 font-semibold text-center min-h-[80px] resize-none font-serif"
                      placeholder="Character spoken dialogue goes here... Leave blank if none."
                    />

                    <label className="text-[10px] font-bold text-purple-600 dark:text-purple-400 uppercase tracking-widest flex items-center gap-2 mt-4">
                      🎙️ Voiceover & Sound
                    </label>
                    <Textarea
                      value={scene.narration}
                      onChange={(e) => onUpdate({ narration: e.target.value })}
                      className="bg-purple-50 dark:bg-purple-500/10 border-none p-4 rounded-xl focus:ring-2 focus:ring-purple-500 transition-all text-sm leading-relaxed text-zinc-900 dark:text-zinc-100 font-medium min-h-[80px] resize-none italic"
                      placeholder="Voiceover narration goes here..."
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Right: AI Prompts & Preview */}
            <div className="p-6 bg-zinc-100 dark:bg-[#202024] space-y-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                    <ImageIcon className="w-3 h-3" /> Visual Direction (Image
                    Prompt)
                  </label>
                </div>
                {generating && !scene.imagePrompt ? (
                  <div className="space-y-2 pt-2 min-h-[120px]">
                    <div className="h-3 bg-zinc-200 dark:bg-zinc-700 rounded w-full"></div>
                    <div className="h-3 bg-zinc-200 dark:bg-zinc-700 rounded w-full"></div>
                    <div className="h-3 bg-zinc-200 dark:bg-zinc-700 rounded w-4/5"></div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {scene.imagePrompt && (
                      <div
                        style={{
                          aspectRatio:
                            project.aspectRatio === "9:16"
                              ? "9/16"
                              : project.aspectRatio === "1:1"
                                ? "1/1"
                                : "16/9",
                        }}
                        className="relative rounded-lg overflow-hidden border border-zinc-300 dark:border-zinc-700 bg-black shadow-lg"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={`https://image.pollinations.ai/prompt/${encodeURIComponent(scene.imagePrompt)}?width=${project.aspectRatio === "9:16" ? 576 : project.aspectRatio === "1:1" ? 768 : 1024}&height=${project.aspectRatio === "9:16" ? 1024 : project.aspectRatio === "1:1" ? 768 : 576}&seed=42&nologo=true`}
                          alt="Scene Preview"
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-black/0 hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 hover:opacity-100">
                          <span className="text-[10px] font-bold tracking-widest uppercase text-white bg-black/60 px-3 py-1 rounded backdrop-blur-sm pointer-events-none">
                            Preview
                          </span>
                        </div>
                      </div>
                    )}
                    <Textarea
                      value={scene.imagePrompt}
                      onChange={(e) =>
                        onUpdate({ imagePrompt: e.target.value })
                      }
                      className="bg-white dark:bg-[#18181b] border border-zinc-200 dark:border-white/5 text-sm font-mono text-zinc-600 dark:text-zinc-300 min-h-[100px] focus:ring-2 focus:ring-zinc-400 resize-none p-3 shadow-sm rounded-lg"
                    />
                  </div>
                )}
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                    <Video className="w-3 h-3" /> Motion Guidance (Video Prompt)
                  </label>
                </div>
                {generating && !scene.videoPrompt ? (
                  <div className="space-y-2 pt-2 min-h-[80px]">
                    <div className="h-3 bg-zinc-200 dark:bg-zinc-700 rounded w-full"></div>
                    <div className="h-3 bg-zinc-200 dark:bg-zinc-700 rounded w-5/6"></div>
                  </div>
                ) : (
                  <Textarea
                    value={scene.videoPrompt}
                    onChange={(e) => onUpdate({ videoPrompt: e.target.value })}
                    className="bg-white dark:bg-[#18181b] border border-zinc-200 dark:border-white/5 text-sm font-mono text-zinc-600 dark:text-zinc-300 min-h-[80px] focus:ring-2 focus:ring-zinc-400 resize-none p-3 shadow-sm rounded-lg"
                  />
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
