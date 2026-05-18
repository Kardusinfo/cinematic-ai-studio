import { create } from "zustand";
import { persist } from "zustand/middleware";
import { v4 as uuidv4 } from "uuid";

export type Character = {
  id: string;
  name: string;
  role: string;
  description: string;
  appearancePrompt: string; // highly detailed prompt segment
  customAppearancePrompt?: string; // override for appearance prompt
  referenceImage?: string; // base64 or URL
};

export type Scene = {
  id: string;
  act: number;
  sequence: number;
  setting: string;
  storyBeat: string;
  description: string;
  narration: string;
  dialogue?: string; /* Add dialogue to distinguish from narration */
  imagePrompt: string;
  videoPrompt: string;
  isGenerating?: boolean;
};

export type Project = {
  id: string;
  name: string;
  logline: string;
  story: string;
  genre: string;
  style: string;
  language: string;
  aspectRatio: string;
  characters: Character[];
  scenes: Scene[];
  createdAt: number;
};

type StoreState = {
  projects: Project[];
  activeProjectId: string | null;
  createProject: (data: Partial<Project>) => string;
  setActiveProject: (id: string) => void;
  updateProject: (id: string, data: Partial<Project>) => void;
  deleteProject: (id: string) => void;

  addCharacter: (projectId: string, character: Partial<Character>) => void;
  updateCharacter: (
    projectId: string,
    characterId: string,
    data: Partial<Character>,
  ) => void;
  deleteCharacter: (projectId: string, characterId: string) => void;

  addScene: (projectId: string, act: number, data?: Partial<Scene>) => void;
  updateScene: (
    projectId: string,
    sceneId: string,
    data: Partial<Scene>,
  ) => void;
  deleteScene: (projectId: string, sceneId: string) => void;

  // Gets current active project
  getActiveProject: () => Project | undefined;
};

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      projects: [],
      activeProjectId: null,

      createProject: (data) => {
        const newProject: Project = {
          id: uuidv4(),
          name: data.name || "Untitled Project",
          logline: data.logline || "",
          story: data.story || "",
          genre: data.genre || "",
          style:
            data.style ||
            "Cinematic, 35mm lens, 8k resolution, highly detailed",
          language: data.language || "English",
          aspectRatio: data.aspectRatio || "16:9",
          characters: [],
          scenes: [],
          createdAt: Date.now(),
        };
        set((state) => ({ projects: [newProject, ...state.projects] }));
        return newProject.id;
      },

      setActiveProject: (id) => set({ activeProjectId: id }),

      updateProject: (id, data) =>
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === id ? { ...p, ...data } : p,
          ),
        })),

      deleteProject: (id) =>
        set((state) => ({
          projects: state.projects.filter((p) => p.id !== id),
          activeProjectId:
            state.activeProjectId === id ? null : state.activeProjectId,
        })),

      addCharacter: (projectId, character) =>
        set((state) => ({
          projects: state.projects.map((p) => {
            if (p.id !== projectId) return p;
            return {
              ...p,
              characters: [
                ...p.characters,
                {
                  id: uuidv4(),
                  name: character.name || "",
                  role: character.role || "",
                  description: character.description || "",
                  appearancePrompt: character.appearancePrompt || "",
                  ...character,
                },
              ],
            };
          }),
        })),

      updateCharacter: (projectId, characterId, data) =>
        set((state) => ({
          projects: state.projects.map((p) => {
            if (p.id !== projectId) return p;
            return {
              ...p,
              characters: p.characters.map((c) =>
                c.id === characterId ? { ...c, ...data } : c,
              ),
            };
          }),
        })),

      deleteCharacter: (projectId, characterId) =>
        set((state) => ({
          projects: state.projects.map((p) => {
            if (p.id !== projectId) return p;
            return {
              ...p,
              characters: p.characters.filter((c) => c.id !== characterId),
            };
          }),
        })),

      addScene: (projectId, act, sceneData) =>
        set((state) => ({
          projects: state.projects.map((p) => {
            if (p.id !== projectId) return p;
            // sequence based on max sequence in that act
            const scenesInAct = p.scenes.filter((s) => s.act === act);
            const seq =
              scenesInAct.length > 0
                ? Math.max(...scenesInAct.map((s) => s.sequence)) + 1
                : 1;

            return {
              ...p,
              scenes: [
                ...p.scenes,
                {
                  id: uuidv4(),
                  act,
                  sequence: seq,
                  setting: "INT. LOCATION - DAY",
                  storyBeat: "",
                  description: "",
                  narration: "",
                  imagePrompt: "",
                  videoPrompt: "",
                  ...sceneData,
                },
              ],
            };
          }),
        })),

      updateScene: (projectId, sceneId, data) =>
        set((state) => ({
          projects: state.projects.map((p) => {
            if (p.id !== projectId) return p;
            return {
              ...p,
              scenes: p.scenes.map((s) =>
                s.id === sceneId ? { ...s, ...data } : s,
              ),
            };
          }),
        })),

      deleteScene: (projectId, sceneId) =>
        set((state) => ({
          projects: state.projects.map((p) => {
            if (p.id !== projectId) return p;
            return {
              ...p,
              scenes: p.scenes.filter((s) => s.id !== sceneId),
            };
          }),
        })),

      getActiveProject: () => {
        const { projects, activeProjectId } = get();
        return projects.find((p) => p.id === activeProjectId);
      },
    }),
    {
      name: "cinematic-studio-storage",
    },
  ),
);
