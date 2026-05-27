"use client";

import { formatCFA } from "@/lib/utils";
import {
  COST_VOLUME_MIDPOINT,
  type CostVolumeRange,
  useOnboardingStore,
} from "@/stores/onboarding-store";

export function DashboardPreview() {
  const {
    companyName,
    sector,
    categories,
    supplierName,
    monthlyCostVolume,
    typicalInvoiceAmount,
  } = useOnboardingStore();

  const monthlyCosts =
    monthlyCostVolume && monthlyCostVolume in COST_VOLUME_MIDPOINT
      ? COST_VOLUME_MIDPOINT[monthlyCostVolume as CostVolumeRange]
      : 50_000_000;

  const leakageEstimate = Math.round(monthlyCosts * 0.03);
  const supplierDebt = typicalInvoiceAmount
    ? Number(typicalInvoiceAmount) * 3
    : 15_000_000;

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-dashed border-primary/30 bg-primary/5 p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-primary">
          Aperçu personnalisé
        </p>
        <h2 className="mt-1 text-lg font-semibold">
          {companyName || "Votre entreprise"}
          {sector ? ` · ${sector}` : ""}
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <PreviewCard
          label="Fuites estimées (3%)"
          value={formatCFA(leakageEstimate)}
          accent="text-red-600"
        />
        <PreviewCard
          label="Dettes fournisseurs"
          value={formatCFA(supplierDebt)}
          accent="text-amber-600"
        />
        <PreviewCard
          label="Catégories suivies"
          value={String(categories.length)}
        />
        <PreviewCard
          label="Fournisseur principal"
          value={supplierName || "—"}
          small
        />
      </div>

      <div className="rounded-lg bg-slate-50 p-4">
        <p className="mb-2 text-xs font-medium text-muted-foreground">
          Répartition des coûts
        </p>
        <div className="space-y-2">
          {categories.slice(0, 5).map((cat, i) => (
            <div key={cat} className="flex items-center gap-2">
              <div
                className="h-2 rounded-full bg-primary"
                style={{ width: `${70 - i * 10}%` }}
              />
              <span className="text-xs text-muted-foreground">{cat}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PreviewCard({
  label,
  value,
  accent,
  small,
}: {
  label: string;
  value: string;
  accent?: string;
  small?: boolean;
}) {
  return (
    <div className="rounded-lg border bg-white p-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p
        className={`mt-1 font-semibold ${accent ?? ""} ${small ? "text-sm truncate" : ""}`}
      >
        {value}
      </p>
    </div>
  );
}
