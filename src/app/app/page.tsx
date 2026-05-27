"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Building2,
  TrendingDown,
  Truck,
  Users,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/app/stat-card";
import { CostBreakdown } from "@/components/app/cost-breakdown";
import { formatCFA } from "@/lib/utils";
import {
  COST_VOLUME_MIDPOINT,
  type CostVolumeRange,
  useOnboardingStore,
} from "@/stores/onboarding-store";

const DEMO = {
  companyName: "CICAM (démo)",
  sector: "Textile",
  leakage: 2_400_000,
  supplierDebt: 15_000_000,
  categories: [
    "Matières premières",
    "Main d'œuvre",
    "Énergie",
    "Logistique",
    "Fournisseurs",
  ],
  supplierName: "SOTUCAM",
};

export default function DashboardPage() {
  const [hydrated, setHydrated] = useState(false);
  const store = useOnboardingStore();

  useEffect(() => {
    setHydrated(true);
  }, []);

  if (!hydrated) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-slate-500">
        Chargement du tableau de bord…
      </div>
    );
  }

  const {
    completed,
    companyName,
    sector,
    categories,
    supplierName,
    monthlyCostVolume,
    typicalInvoiceAmount,
  } = store;

  const isDemo = !companyName;
  const displayCompany = companyName || DEMO.companyName;
  const displaySector = sector || DEMO.sector;
  const displayCategories =
    categories.length > 0 ? categories : DEMO.categories;
  const displaySupplier = supplierName || DEMO.supplierName;

  const monthlyCosts =
    monthlyCostVolume && monthlyCostVolume in COST_VOLUME_MIDPOINT
      ? COST_VOLUME_MIDPOINT[monthlyCostVolume as CostVolumeRange]
      : 80_000_000;

  const leakage =
    monthlyCosts > 0
      ? Math.round(monthlyCosts * 0.03)
      : DEMO.leakage;

  const supplierDebt = typicalInvoiceAmount
    ? Number(typicalInvoiceAmount) * 3
    : DEMO.supplierDebt;

  return (
    <div className="p-6 lg:p-8">
      {isDemo && (
        <div className="mb-6 flex items-center gap-3 rounded-xl border border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50 px-4 py-3">
          <Sparkles className="h-5 w-5 shrink-0 text-blue-600" />
          <p className="text-sm text-blue-900">
            <strong>Mode démo</strong> — Données fictives CICAM.{" "}
            <Link href="/app/onboarding" className="font-semibold underline">
              Configurez votre entreprise
            </Link>{" "}
            pour un tableau de bord personnalisé.
          </p>
        </div>
      )}

      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Building2 className="h-4 w-4" />
            {displaySector}
          </div>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 lg:text-3xl">
            {displayCompany}
          </h1>
          <p className="mt-1 text-slate-500">
            Tableau de bord · {new Date().toLocaleDateString("fr-FR", { month: "long", year: "numeric" })}
          </p>
        </div>
        {!completed && (
          <Button asChild className="shadow-lg shadow-blue-500/20">
            <Link href="/app/onboarding">Terminer la configuration</Link>
          </Button>
        )}
      </div>

      <div className="mb-6 rounded-xl border border-red-200 bg-gradient-to-r from-red-50 to-orange-50 p-4">
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
          <div>
            <p className="font-semibold text-red-900">
              Alerte : fuites estimées à {formatCFA(leakage)} ce mois
            </p>
            <p className="mt-1 text-sm text-red-700/80">
              Basé sur 3% de votre volume de coûts mensuels. Action recommandée
              avant clôture comptable.
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Fuites estimées"
          value={formatCFA(leakage)}
          sub="3% du volume mensuel"
          icon={TrendingDown}
          variant="danger"
        />
        <StatCard
          label="Dettes fournisseurs"
          value={formatCFA(supplierDebt)}
          sub={displaySupplier}
          icon={Truck}
          variant="warning"
        />
        <StatCard
          label="Catégories suivies"
          value={String(displayCategories.length)}
          sub={displayCategories.slice(0, 2).join(", ") + "…"}
          icon={Users}
          variant="success"
        />
        <StatCard
          label="Volume mensuel"
          value={formatCFA(monthlyCosts)}
          sub="Coûts opérationnels"
          icon={Building2}
          variant="default"
        />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <CostBreakdown categories={displayCategories} />
        </div>
        <div className="space-y-4 lg:col-span-2">
          <div className="rounded-xl border bg-white p-5 shadow-sm">
            <h3 className="font-semibold">Fournisseur principal</h3>
            <p className="mt-3 text-2xl font-bold text-slate-900">
              {displaySupplier}
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Suivi des échéances et montants typiques
            </p>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800">
              Économie potentielle
            </p>
            <p className="mt-2 text-2xl font-bold text-emerald-700">
              {formatCFA(leakage * 12)}
            </p>
            <p className="mt-1 text-sm text-emerald-600/80">par an si corrigé</p>
          </div>
        </div>
      </div>
    </div>
  );
}
