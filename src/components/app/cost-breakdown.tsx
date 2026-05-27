"use client";

const DEMO_BARS = [
  { label: "Matières premières", pct: 38, amount: "47M" },
  { label: "Main d'œuvre", pct: 27, amount: "33M" },
  { label: "Énergie", pct: 16, amount: "20M" },
  { label: "Logistique", pct: 12, amount: "15M" },
  { label: "Fournisseurs", pct: 7, amount: "9M" },
];

export function CostBreakdown({ categories }: { categories: string[] }) {
  const bars =
    categories.length > 0
      ? categories.slice(0, 5).map((cat, i) => ({
          label: cat,
          pct: Math.max(8, 40 - i * 7),
          amount: "—",
        }))
      : DEMO_BARS;

  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
      <h3 className="font-semibold text-slate-900">Répartition des coûts</h3>
      <p className="mt-1 text-sm text-slate-500">Par catégorie ce mois-ci</p>
      <div className="mt-6 space-y-4">
        {bars.map((bar) => (
          <div key={bar.label}>
            <div className="mb-1.5 flex justify-between text-sm">
              <span className="font-medium text-slate-700">{bar.label}</span>
              <span className="text-slate-500">{bar.pct}%</span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-500 via-blue-600 to-emerald-500 transition-all duration-700"
                style={{ width: `${bar.pct}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
