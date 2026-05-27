import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Sector =
  | "Textile"
  | "Agro-industrie"
  | "BTP"
  | "Autre";

export type CostVolumeRange =
  | "0-10M"
  | "10M-50M"
  | "50M-200M"
  | "200M+";

export const DEFAULT_CATEGORIES = [
  "Matières premières",
  "Main d'œuvre",
  "Énergie",
  "Logistique",
  "Fournisseurs",
] as const;

export interface OnboardingState {
  currentStep: number;
  completed: boolean;
  companyName: string;
  sector: Sector | "";
  employeeCount: string;
  monthlyCostVolume: CostVolumeRange | "";
  categories: string[];
  customCategoryInput: string;
  supplierName: string;
  supplierContact: string;
  paymentTermsDays: string;
  typicalInvoiceAmount: string;
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  skipOnboarding: () => void;
  completeOnboarding: () => void;
  setCompanyProfile: (data: Partial<Pick<OnboardingState, "companyName" | "sector" | "employeeCount" | "monthlyCostVolume">>) => void;
  toggleCategory: (category: string) => void;
  addCustomCategory: () => void;
  removeCategory: (category: string) => void;
  setSupplier: (data: Partial<Pick<OnboardingState, "supplierName" | "supplierContact" | "paymentTermsDays" | "typicalInvoiceAmount">>) => void;
  setCustomCategoryInput: (value: string) => void;
  resetOnboarding: () => void;
}

const initialState = {
  currentStep: 1,
  completed: false,
  companyName: "",
  sector: "" as Sector | "",
  employeeCount: "",
  monthlyCostVolume: "" as CostVolumeRange | "",
  categories: [...DEFAULT_CATEGORIES],
  customCategoryInput: "",
  supplierName: "",
  supplierContact: "",
  paymentTermsDays: "30",
  typicalInvoiceAmount: "",
};

export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set, get) => ({
      ...initialState,
      setStep: (step) => set({ currentStep: step }),
      nextStep: () =>
        set({ currentStep: Math.min(get().currentStep + 1, 4) }),
      prevStep: () =>
        set({ currentStep: Math.max(get().currentStep - 1, 1) }),
      skipOnboarding: () => set({ completed: true, currentStep: 4 }),
      completeOnboarding: () => set({ completed: true }),
      setCompanyProfile: (data) => set(data),
      toggleCategory: (category) => {
        const { categories } = get();
        set({
          categories: categories.includes(category)
            ? categories.filter((c) => c !== category)
            : [...categories, category],
        });
      },
      addCustomCategory: () => {
        const { customCategoryInput, categories } = get();
        const trimmed = customCategoryInput.trim();
        if (!trimmed || categories.includes(trimmed)) return;
        set({
          categories: [...categories, trimmed],
          customCategoryInput: "",
        });
      },
      removeCategory: (category) =>
        set({ categories: get().categories.filter((c) => c !== category) }),
      setSupplier: (data) => set(data),
      setCustomCategoryInput: (value) => set({ customCategoryInput: value }),
      resetOnboarding: () => set(initialState),
    }),
    { name: "costiq-onboarding" }
  )
);

export const COST_VOLUME_LABELS: Record<CostVolumeRange, string> = {
  "0-10M": "0 – 10 M FCFA",
  "10M-50M": "10 – 50 M FCFA",
  "50M-200M": "50 – 200 M FCFA",
  "200M+": "200 M+ FCFA",
};

export const COST_VOLUME_MIDPOINT: Record<CostVolumeRange, number> = {
  "0-10M": 5_000_000,
  "10M-50M": 30_000_000,
  "50M-200M": 125_000_000,
  "200M+": 300_000_000,
};
