import { type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const variants = {
  danger: {
    card: "border-red-100 bg-gradient-to-br from-red-50 to-orange-50",
    icon: "bg-red-100 text-red-600",
    value: "text-red-700",
  },
  warning: {
    card: "border-amber-100 bg-gradient-to-br from-amber-50 to-yellow-50",
    icon: "bg-amber-100 text-amber-600",
    value: "text-amber-700",
  },
  success: {
    card: "border-emerald-100 bg-gradient-to-br from-emerald-50 to-teal-50",
    icon: "bg-emerald-100 text-emerald-600",
    value: "text-emerald-700",
  },
  default: {
    card: "border-slate-200 bg-white",
    icon: "bg-blue-100 text-blue-600",
    value: "text-slate-900",
  },
};

export function StatCard({
  label,
  value,
  sub,
  icon: Icon,
  variant = "default",
}: {
  label: string;
  value: string;
  sub?: string;
  icon: LucideIcon;
  variant?: keyof typeof variants;
}) {
  const v = variants[variant];
  return (
    <div
      className={cn(
        "rounded-xl border p-5 shadow-sm transition hover:shadow-md",
        v.card
      )}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            {label}
          </p>
          <p className={cn("mt-2 text-2xl font-bold", v.value)}>{value}</p>
          {sub && <p className="mt-1 text-xs text-slate-500">{sub}</p>}
        </div>
        <div className={cn("rounded-xl p-3", v.icon)}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}
