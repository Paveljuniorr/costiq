import { create } from "zustand";
import { persist } from "zustand/middleware";

export type PainPoint =
  | "Dettes fournisseurs"
  | "Pertes d'inventaire"
  | "Délais de paiement"
  | "Équité négative";

export interface GeneratedEmail {
  id: string;
  companyName: string;
  contactName: string;
  contactTitle: string;
  painPoint: PainPoint;
  monthlyCosts: number;
  body: string;
  createdAt: string;
}

export interface PitchEmailFormState {
  companyName: string;
  contactName: string;
  contactTitle: string;
  painPoint: PainPoint | "";
  monthlyCosts: string;
}

interface PitchEmailStore {
  form: PitchEmailFormState;
  generatedEmail: string | null;
  isGenerating: boolean;
  history: GeneratedEmail[];
  setForm: (data: Partial<PitchEmailFormState>) => void;
  setGeneratedEmail: (email: string | null) => void;
  setIsGenerating: (value: boolean) => void;
  addToHistory: (entry: Omit<GeneratedEmail, "id" | "createdAt">) => void;
  clearHistory: () => void;
}

const defaultForm: PitchEmailFormState = {
  companyName: "",
  contactName: "",
  contactTitle: "",
  painPoint: "",
  monthlyCosts: "",
};

export const usePitchEmailStore = create<PitchEmailStore>()(
  persist(
    (set, get) => ({
      form: defaultForm,
      generatedEmail: null,
      isGenerating: false,
      history: [],
      setForm: (data) => set({ form: { ...get().form, ...data } }),
      setGeneratedEmail: (email) => set({ generatedEmail: email }),
      setIsGenerating: (value) => set({ isGenerating: value }),
      addToHistory: (entry) => {
        const newEntry: GeneratedEmail = {
          ...entry,
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
        };
        const history = [newEntry, ...get().history].slice(0, 5);
        set({ history });
      },
      clearHistory: () => set({ history: [] }),
    }),
    { name: "costiq-pitch-emails" }
  )
);

export const PAIN_POINT_OPTIONS: PainPoint[] = [
  "Dettes fournisseurs",
  "Pertes d'inventaire",
  "Délais de paiement",
  "Équité négative",
];
