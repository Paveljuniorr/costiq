"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { OnboardingShell } from "@/components/onboarding/onboarding-shell";
import { DashboardPreview } from "@/components/onboarding/dashboard-preview";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  COST_VOLUME_LABELS,
  DEFAULT_CATEGORIES,
  type CostVolumeRange,
  type Sector,
  useOnboardingStore,
} from "@/stores/onboarding-store";

const SECTORS: Sector[] = ["Textile", "Agro-industrie", "BTP", "Autre"];
const VOLUME_RANGES = Object.keys(COST_VOLUME_LABELS) as CostVolumeRange[];

export default function OnboardingPage() {
  const router = useRouter();
  const [hydrated, setHydrated] = useState(false);
  const store = useOnboardingStore();

  useEffect(() => {
    setHydrated(true);
  }, []);

  if (!hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center text-muted-foreground">
        Chargement…
      </div>
    );
  }

  const {
    currentStep,
    companyName,
    sector,
    employeeCount,
    monthlyCostVolume,
    categories,
    customCategoryInput,
    supplierName,
    supplierContact,
    paymentTermsDays,
    typicalInvoiceAmount,
    setCompanyProfile,
    toggleCategory,
    addCustomCategory,
    removeCategory,
    setCustomCategoryInput,
    setSupplier,
    nextStep,
    prevStep,
    skipOnboarding,
    completeOnboarding,
  } = store;

  const handleSkip = () => {
    skipOnboarding();
    router.push("/app");
  };

  const step1Valid =
    companyName.trim() &&
    sector &&
    employeeCount.trim() &&
    monthlyCostVolume;

  const step3Valid =
    supplierName.trim() &&
    supplierContact.trim() &&
    paymentTermsDays.trim() &&
    typicalInvoiceAmount.trim();

  if (currentStep === 1) {
    return (
      <OnboardingShell
        step={1}
        title="Profil de l'entreprise"
        description="Commençons par comprendre votre structure et votre volume de coûts."
        showBack={false}
        onNext={step1Valid ? nextStep : undefined}
        nextDisabled={!step1Valid}
        onSkip={handleSkip}
      >
        <div className="space-y-4">
          <Field label="Nom de l'entreprise">
            <Input
              value={companyName}
              onChange={(e) => setCompanyProfile({ companyName: e.target.value })}
              placeholder="Ex. CICAM"
            />
          </Field>
          <Field label="Secteur d'activité">
            <Select
              value={sector}
              onValueChange={(v) => setCompanyProfile({ sector: v as Sector })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Sélectionner un secteur" />
              </SelectTrigger>
              <SelectContent>
                {SECTORS.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <Field label="Nombre d'employés">
            <Input
              type="number"
              min={1}
              value={employeeCount}
              onChange={(e) =>
                setCompanyProfile({ employeeCount: e.target.value })
              }
              placeholder="Ex. 120"
            />
          </Field>
          <Field label="Volume mensuel de coûts (FCFA)">
            <Select
              value={monthlyCostVolume}
              onValueChange={(v) =>
                setCompanyProfile({ monthlyCostVolume: v as CostVolumeRange })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Sélectionner une fourchette" />
              </SelectTrigger>
              <SelectContent>
                {VOLUME_RANGES.map((range) => (
                  <SelectItem key={range} value={range}>
                    {COST_VOLUME_LABELS[range]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
        </div>
      </OnboardingShell>
    );
  }

  if (currentStep === 2) {
    const allOptions = [
      ...DEFAULT_CATEGORIES,
      ...categories.filter((c) => !DEFAULT_CATEGORIES.includes(c as (typeof DEFAULT_CATEGORIES)[number])),
    ];
    const uniqueOptions = Array.from(new Set(allOptions));

    return (
      <OnboardingShell
        step={2}
        title="Catégories de coûts"
        description="Sélectionnez les postes de dépenses que vous souhaitez suivre."
        onBack={prevStep}
        onNext={categories.length > 0 ? nextStep : undefined}
        nextDisabled={categories.length === 0}
        onSkip={handleSkip}
      >
        <div className="space-y-4">
          <div className="space-y-3">
            {uniqueOptions.map((cat) => (
              <label
                key={cat}
                className="flex cursor-pointer items-center gap-3 rounded-md border p-3 hover:bg-slate-50"
              >
                <Checkbox
                  checked={categories.includes(cat)}
                  onCheckedChange={() => toggleCategory(cat)}
                />
                <span className="text-sm font-medium">{cat}</span>
                {!DEFAULT_CATEGORIES.includes(cat as (typeof DEFAULT_CATEGORIES)[number]) && (
                  <button
                    type="button"
                    className="ml-auto text-xs text-muted-foreground hover:text-red-600"
                    onClick={(e) => {
                      e.preventDefault();
                      removeCategory(cat);
                    }}
                  >
                    Supprimer
                  </button>
                )}
              </label>
            ))}
          </div>
          <div className="flex gap-2">
            <Input
              value={customCategoryInput}
              onChange={(e) => setCustomCategoryInput(e.target.value)}
              placeholder="Catégorie personnalisée"
              onKeyDown={(e) => e.key === "Enter" && addCustomCategory()}
            />
            <Button type="button" variant="outline" onClick={addCustomCategory}>
              Ajouter
            </Button>
          </div>
        </div>
      </OnboardingShell>
    );
  }

  if (currentStep === 3) {
    return (
      <OnboardingShell
        step={3}
        title="Premier fournisseur"
        description="Ajoutez votre fournisseur principal pour commencer le suivi."
        onBack={prevStep}
        onNext={step3Valid ? nextStep : undefined}
        nextDisabled={!step3Valid}
        onSkip={handleSkip}
      >
        <div className="space-y-4">
          <Field label="Nom du fournisseur">
            <Input
              value={supplierName}
              onChange={(e) => setSupplier({ supplierName: e.target.value })}
              placeholder="Ex. SOTUCAM"
            />
          </Field>
          <Field label="Contact (email ou téléphone)">
            <Input
              value={supplierContact}
              onChange={(e) => setSupplier({ supplierContact: e.target.value })}
              placeholder="contact@fournisseur.cm"
            />
          </Field>
          <Field label="Délai de paiement (jours)">
            <Input
              type="number"
              min={0}
              value={paymentTermsDays}
              onChange={(e) =>
                setSupplier({ paymentTermsDays: e.target.value })
              }
            />
          </Field>
          <Field label="Montant typique de facture (FCFA)">
            <Input
              type="number"
              min={0}
              value={typicalInvoiceAmount}
              onChange={(e) =>
                setSupplier({ typicalInvoiceAmount: e.target.value })
              }
              placeholder="Ex. 5000000"
            />
          </Field>
        </div>
      </OnboardingShell>
    );
  }

  return (
    <OnboardingShell
      step={4}
      title="Votre tableau de bord"
      description="Voici un aperçu de ce que CostIQ affichera pour votre entreprise."
      onBack={prevStep}
      nextLabel="Accéder à mon tableau de bord"
      onNext={() => {
        completeOnboarding();
        router.push("/app");
      }}
      onSkip={handleSkip}
    >
      <DashboardPreview />
    </OnboardingShell>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      {children}
    </div>
  );
}
