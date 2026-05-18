"use client";

import { motion } from "motion/react";
import {
  Bell,
  ChevronDown,
  CircleUserRound,
  Coins,
  FolderClosed,
  Grid2X2,
  ImageIcon,
  Moon,
  MoreHorizontal,
  Palette,
  Plus,
  Settings,
  UploadCloud,
  WalletCards,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useStore } from "@/store/useProjectStore";

const navItems = [
  { label: "Dashboard", icon: Grid2X2 },
  { label: "Projects", icon: FolderClosed, badge: "3" },
  { label: "Generate Creatives", icon: Palette, active: true },
  { label: "Media Library", icon: ImageIcon },
];

const accountItems = [
  { label: "Wallet", icon: WalletCards },
  { label: "Settings", icon: Settings, trailing: true },
];

function BrandMark() {
  return (
    <div className="relative h-10 w-10">
      <div className="absolute inset-y-1 left-2 w-4 rounded-[6px] bg-[#2f86ff] shadow-[0_0_18px_rgba(47,134,255,0.35)] skew-y-[-28deg]" />
      <div className="absolute inset-y-0 right-2 w-4 rounded-[6px] bg-white skew-y-[28deg]" />
      <div className="absolute bottom-1 left-[17px] h-7 w-4 rounded-[5px] bg-[#d9dde8] skew-y-[28deg]" />
    </div>
  );
}

function CreativeStack() {
  const cards = [
    "from-[#30b4ff] via-[#65d0ff] to-[#b9f1ff]",
    "from-[#ffc341] via-[#ffde74] to-[#fff1b7]",
    "from-[#e6e7eb] via-[#b9bcc5] to-[#f7f7f8]",
  ];

  return (
    <div className="relative mx-auto mb-5 h-[154px] w-[254px]">
      {cards.map((gradient, index) => {
        const transforms = [
          "-rotate-8 left-7 top-7",
          "rotate-0 left-[76px] top-3 z-20",
          "rotate-8 right-7 top-7",
        ];

        return (
          <div
            key={gradient}
            className={`absolute h-[126px] w-[88px] overflow-hidden rounded-[9px] border-[5px] border-[#eef0f4] bg-gradient-to-br ${gradient} shadow-[0_18px_35px_rgba(0,0,0,0.28)] ${transforms[index]}`}
          >
            <div className="absolute inset-x-3 top-5 h-8 rounded-full bg-black/20" />
            <div className="absolute bottom-4 left-3 h-12 w-12 rounded-full bg-black/25" />
            <div className="absolute bottom-5 right-2 h-16 w-7 rounded-full bg-white/35" />
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.35),transparent_48%)]" />
          </div>
        );
      })}
    </div>
  );
}

export default function Home() {
  const router = useRouter();
  const { createProject, setActiveProject } = useStore();

  const handleCreateProject = () => {
    const newId = createProject({
      name: "Untitled Creative",
      logline: "",
      genre: "Campaign",
    });
    setActiveProject(newId);
    router.push(`/project/${newId}`);
  };

  return (
    <main className="min-h-screen bg-[#111113] text-white">
      <div className="flex min-h-screen gap-12 px-14 py-14">
        <aside className="flex w-[300px] shrink-0 flex-col overflow-hidden rounded-[18px] border border-white/[0.03] bg-[#20212b] shadow-[0_24px_80px_rgba(0,0,0,0.34)]">
          <div className="flex h-20 items-center gap-3 border-b border-white/[0.04] px-7">
            <BrandMark />
            <span className="text-[25px] font-extrabold tracking-[-0.03em] text-white">
              Flecto
            </span>
          </div>

          <nav className="pt-7">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                className={`flex h-12 w-full items-center gap-4 px-9 text-left text-[15px] font-extrabold transition ${
                  item.active
                    ? "bg-[#303443] text-white"
                    : "text-[#858995] hover:bg-white/[0.03] hover:text-white"
                }`}
              >
                <item.icon
                  className={`h-[22px] w-[22px] ${
                    item.active ? "text-[#2c85ff]" : "text-[#8b909d]"
                  }`}
                  strokeWidth={item.active ? 2.8 : 2.5}
                />
                <span className="min-w-0 flex-1">{item.label}</span>
                {item.badge && (
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-[#ff2d71] text-[12px] font-black text-white shadow-[0_8px_18px_rgba(255,45,113,0.36)]">
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </nav>

          <div className="mt-auto px-8 pb-8">
            <p className="mb-7 text-[14px] font-black uppercase tracking-[0.02em] text-[#666a78]">
              Account
            </p>
            <div className="space-y-4">
              {accountItems.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  className="flex h-10 w-full items-center gap-4 text-left text-[15px] font-extrabold text-[#8d919d] transition hover:text-white"
                >
                  <item.icon className="h-[22px] w-[22px]" strokeWidth={2.6} />
                  <span className="flex-1">{item.label}</span>
                  {item.trailing && (
                    <ChevronDown className="h-4 w-4 text-[#747988]" />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="flex h-[88px] items-center gap-3 border-t border-white/[0.05] bg-[#2c2f3e] px-8">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#d8ef8c] to-[#527eff] ring-2 ring-white/60">
              <CircleUserRound className="h-7 w-7 text-[#172033]" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[15px] font-black tracking-[-0.01em]">
                Yathish Jinde
              </p>
              <p className="truncate text-[12px] font-bold text-[#626778]">
                Yathish@gmail.com
              </p>
            </div>
            <MoreHorizontal className="h-5 w-5 text-[#aaafbd]" />
          </div>
        </aside>

        <section className="flex min-w-0 flex-1 flex-col">
          <header className="flex h-[86px] items-center justify-between rounded-[24px] bg-[#22222d] px-9 shadow-[0_18px_55px_rgba(0,0,0,0.28)]">
            <button
              type="button"
              className="flex items-center gap-3 text-[15px] font-extrabold"
            >
              <span className="grid h-6 w-6 place-items-center rounded-md bg-[#237cff]">
                <FolderClosed className="h-4 w-4 text-[#111113]" fill="white" />
              </span>
              <span>Yathish Projects</span>
              <ChevronDown className="h-4 w-4 text-[#656a7a]" />
            </button>

            <div className="flex items-center gap-6">
              <Bell className="h-6 w-6 text-white" strokeWidth={2.1} />
              <Moon className="h-6 w-6 text-white" strokeWidth={2.1} />
              <div className="h-6 w-px bg-white/[0.07]" />
              <div className="flex h-8 items-center gap-2 rounded-md bg-[#303242] px-3 text-[12px] font-black text-[#ffc04d] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                <Coins className="h-4 w-4 text-[#ffc04d]" fill="#ffc04d" />
                711 CREDITS
              </div>
            </div>
          </header>

          <div className="relative flex flex-1 items-center justify-center">
            <div className="absolute inset-x-[-56px] top-[148px] h-px bg-[#121a2a]" />
            <motion.section
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="w-full max-w-[640px] rounded-[20px] bg-[#22232a] px-14 pb-10 pt-9 text-center shadow-[0_22px_70px_rgba(0,0,0,0.42)]"
            >
              <CreativeStack />
              <h1 className="text-[48px] font-black leading-none tracking-[-0.055em] text-white">
                Generate Creatives
              </h1>
              <p className="mx-auto mt-7 max-w-[490px] text-[16px] font-bold leading-[1.18] tracking-[-0.015em] text-[#f0f1f6]">
                Upload your product image to instantly generate banners,
                videos, and animations-ready for multi-platform campaigns.
              </p>

              <div className="mt-8 flex items-center justify-center gap-6">
                <button
                  type="button"
                  onClick={handleCreateProject}
                  className="flex h-11 items-center gap-2 rounded-[10px] bg-[#2188ff] px-5 text-[15px] font-black text-white shadow-[0_12px_28px_rgba(33,136,255,0.28)] transition hover:bg-[#1479f0]"
                >
                  <UploadCloud className="h-4 w-4" strokeWidth={3} />
                  Upload Image
                </button>
                <button
                  type="button"
                  className="flex h-11 items-center gap-2 rounded-[8px] bg-[#292a33] px-5 text-[15px] font-black text-white shadow-[0_12px_24px_rgba(0,0,0,0.18)] transition hover:bg-[#30313b]"
                >
                  <ImageIcon className="h-4 w-4" strokeWidth={3} />
                  Select From Assets
                </button>
              </div>

              <p className="mt-6 text-[9px] font-bold text-[#707582]">
                Max file size: 20MB - Supported: JPG, PNG - Processing takes
                ~15 seconds
              </p>
            </motion.section>
          </div>
        </section>
      </div>
    </main>
  );
}
