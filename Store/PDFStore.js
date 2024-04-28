import { create } from "zustand";

const usePDFStore = create((set) => ({
  images: [],

  addImage: (src) => set((state) => ({ images: [...state.images, src] })),

  removeImage: (src) =>
    set((state) => ({
      images: state.images.filter((imageSrc) => imageSrc !== src),
    })),

  clearImages: () => set({ images: [] }),
}));

export default usePDFStore;
