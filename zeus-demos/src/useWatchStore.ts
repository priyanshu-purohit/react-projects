import { create } from "zustand";


interface ProductsState {
    productStates: Record<
    string,
    {
        currentImage: string;
        hover: boolean,
    }
    >;
    setproductImage: (productId: string, image: string) => void;
    setProductHover: (productId: string, hover: boolean) => void;
    initalizeProduct: (prouctId: string, initialImage: string) => void;
};


interface FilterState {
  selectedCountries: string[];
  selectedColors: string[];
  selectedPriceRange: { min: number; max: number } | null;
  setSelectedCountries: (countries: string[]) => void;
  setSelectedColors: (colors: string[]) => void;
  setSelectedPriceRange: (range: { min: number; max: number } | null) => void;
  clearFilters: () => void;
};


export const useProuductStore = create<ProductsState>((set) => ({
    productStates: {},


    setproductImage: (productId, image) => set((state) => (
        {
            productStates: {...state.productStates, [productId]: {...state.productStates[productId], currentImage: image}}
        }
    )),
    setProductHover: (productId, hover) => set((state) => (
        {productStates: {...state.productStates, [productId]: {...state.productStates[productId], hover: hover}}}
    )),
    initalizeProduct: (productId, initialImage) => set((state) => (
        {
            productStates: { ...state.productStates, [productId]: {...state.productStates[productId], currentImage: initialImage} }
        }
    )),

}));


export const useFilterStore = create<FilterState>((set) => ({
   selectedCountries: [],
   selectedColors: [],
   selectedPriceRange: null,
   setSelectedCountries: (countries) => set((state) => ({
    selectedCountries: [...state.selectedCountries, ...countries],
   })),
   setSelectedColors: (colors) => set((state) => ({
    selectedColors: [...state.selectedColors, ...colors],
   })),
   setSelectedPriceRange: (range) => set({
    selectedPriceRange: range
   }),
   clearFilters: () => set(
    {
        selectedCountries: [],
        selectedColors: [],
        selectedPriceRange: null,
    }
   )

}));
