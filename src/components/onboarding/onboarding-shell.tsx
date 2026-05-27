"use client";

import Link from "next/link";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";

const STEP_LABELS = [
  "Profil entreprise",
  "Catégories de coûts",
  "Premier fournisseur",
  "Aperçu tableau de bord",
];

interface OnboardingShellProps {
  step: number;
  title: string;
  description: string;
  children: React.ReactNode;
  onBack?: () => void;
  onNext?: () => void;
  onSkip?: () => void;
  nextLabel?: string;
  nextDisabled?: boolean;
  showBack?: boolean;
}

export function OnboardingShell({
  step,
  title,
  description,
  children,
  onBack,
  onNext,
  onSkip,
  nextLabel = "Continuer",
  nextDisabled = false,
  showBack = true,
}: OnboardingShellProps) {
  const progress = (step / 4) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="mx-auto max-w-2xl px-4 py-8">
        <div className="mb-8">
          <div className="mb-2 flex items-center justify-between text-sm text-muted-foreground">
            <span>
              Étape {step} sur 4 — {STEP_LABELS[step - 1]}
            </span>
            {onSkip ? (
              <button
                type="button"
                className="text-primary hover:underline"
                onClick={onSkip}
              >
                Passer (démo)
              </button>
            ) : (
              <Link href="/app" className="text-primary hover:underline">
                Passer (démo)
              </Link>
            )}
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
          <p className="mt-1 text-muted-foreground">{description}</p>
        </div>

        <div className="rounded-xl border bg-white p-6 shadow-sm">{children}</div>

        <div className="mt-6 flex items-center justify-between">
          {showBack && step > 1 ? (
            <Button type="button" variant="outline" onClick={onBack}>
              Retour
            </Button>
          ) : (
            <div />
          )}
          {onNext && (
            <Button type="button" onClick={onNext} disabled={nextDisabled}>
              {nextLabel}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
