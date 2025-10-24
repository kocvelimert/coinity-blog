import { create } from 'zustand';

interface EditorState {
  activeEditorId: string | null;
  setActiveEditor: (id: string | null) => void;
}

export const useEditorStore = create<EditorState>((set) => ({
  activeEditorId: null,
  setActiveEditor: (id) => set({ activeEditorId: id }),
}));

