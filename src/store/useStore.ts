import { create } from 'zustand';

interface AppState {
  scrollProgress: number;
  setScrollProgress: (progress: number) => void;
  mousePosition: { x: number; y: number };
  setMousePosition: (x: number, y: number) => void;
  activeSection: number;
  setActiveSection: (index: number) => void;
  uHeat: number;
  setUHeat: (heat: number) => void;
}

export const useStore = create<AppState>((set) => ({
  scrollProgress: 0,
  setScrollProgress: (progress) => set({ scrollProgress: progress }),
  mousePosition: { x: 0, y: 0 },
  setMousePosition: (x, y) => set({ mousePosition: { x, y } }),
  activeSection: 0,
  setActiveSection: (index) => set({ activeSection: index }),
  uHeat: 0,
  setUHeat: (heat) => set({ uHeat: heat }),
}));
