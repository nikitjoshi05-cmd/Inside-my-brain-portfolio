import { create } from "zustand";

interface BrainState {
    isOverlayOpen: boolean;
    activeRegion: string | null;
    labelsVisible: boolean;
    setOverlayOpen: (isOpen: boolean) => void;
    setActiveRegion: (region: string | null) => void;
    setLabelsVisible: (visible: boolean) => void;
}

export const useBrainStore = create<BrainState>((set) => ({
    isOverlayOpen: false,
    activeRegion: null,
    labelsVisible: false,
    setOverlayOpen: (isOpen) => set({ isOverlayOpen: isOpen }),
    setActiveRegion: (region) => set({ activeRegion: region }),
    setLabelsVisible: (visible) => set({ labelsVisible: visible }),
}));
