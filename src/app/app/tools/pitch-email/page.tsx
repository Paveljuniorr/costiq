"use client";

import { useEffect, useState } from "react";
import { Copy, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatCFA } from "@/lib/utils";
import {
  PAIN_POINT_OPTIONS,
  type PainPoint,
  usePitchEmailStore,
} from "@/stores/pitch-email-store";

export default function PitchEmailPage() {
  const [hydrated, setHydrated] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    form,
    generatedEmail,
    isGenerating,
    history,
    setForm,
    setGeneratedEmail,
    setIsGenerating,
    addToHistory,
  } = usePitchEmailStore();

  useEffect(() => {
    setHydrated(true);
  }, []);

  const monthlyCostsNum = Number(form.monthlyCosts.replace(/\s/g, ""));
  const roiPreview =
    monthlyCostsNum > 0 ? Math.round(monthlyCostsNum * 0.03) : null;

  const isValid =
    form.companyName.trim() &&
    form.contactName.trim() &&
    form.contactTitle.trim() &&
    form.painPoint &&
    monthlyCostsNum > 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;

    setError(null);
    setIsGenerating(true);
    setGeneratedEmail(null);

    try {
      const res = await fetch("/api/pitch-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyName: form.companyName.trim(),
          contactName: form.contactName.trim(),
          contactTitle: form.contactTitle.trim(),
          painPoint: form.painPoint,
          monthlyCosts: monthlyCostsNum,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Erreur inconnue");
      }

      setGeneratedEmail(data.email);
      addToHistory({
        companyName: form.companyName.trim(),
        contactName: form.contactName.trim(),
        contactTitle: form.contactTitle.trim(),
        painPoint: form.painPoint as PainPoint,
        monthlyCosts: monthlyCostsNum,
        body: data.email,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur de génération");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = async () => {
    if (!generatedEmail) return;
    await navigator.clipboard.writeText(generatedEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-3xl p-8 text-muted-foreground">
        Chargement…
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8 p-8">
      <div>
        <h1 className="text-2xl font-bold">Générateur d&apos;emails de prospection</h1>
        <p className="mt-1 text-muted-foreground">
          Générez des emails personnalisés pour pitcher CostIQ à vos prospects.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Informations du prospect</CardTitle>
          <CardDescription>
            Remplissez les champs pour générer un email en français via Claude.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Field label="Nom de l'entreprise">
              <Input
                value={form.companyName}
                onChange={(e) => setForm({ companyName: e.target.value })}
                placeholder="Ex. CICAM"
              />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Nom du contact">
                <Input
                  value={form.contactName}
                  onChange={(e) => setForm({ contactName: e.target.value })}
                  placeholder="Ex. Jean Mbarga"
                />
              </Field>
              <Field label="Titre / fonction">
                <Input
                  value={form.contactTitle}
                  onChange={(e) => setForm({ contactTitle: e.target.value })}
                  placeholder="Ex. Directeur Administratif et Financier"
                />
              </Field>
            </div>
            <Field label="Point de douleur identifié">
              <Select
                value={form.painPoint}
                onValueChange={(v) => setForm({ painPoint: v as PainPoint })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner" />
                </SelectTrigger>
                <SelectContent>
                  {PAIN_POINT_OPTIONS.map((p) => (
                    <SelectItem key={p} value={p}>
                      {p}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field label="Coûts mensuels estimés (FCFA)">
              <Input
                type="number"
                min={0}
                value={form.monthlyCosts}
                onChange={(e) => setForm({ monthlyCosts: e.target.value })}
                placeholder="Ex. 80000000"
              />
              {roiPreview !== null && (
                <p className="text-xs text-muted-foreground">
                  ROI estimé (3%) : {formatCFA(roiPreview)} / mois
                </p>
              )}
            </Field>
            {error && (
              <p className="text-sm text-red-600">{error}</p>
            )}
            <Button type="submit" disabled={!isValid || isGenerating}>
              {isGenerating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Génération…
                </>
              ) : (
                "Générer l'email"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {generatedEmail && (
        <Card>
          <CardHeader className="flex flex-row items-start justify-between space-y-0">
            <div>
              <CardTitle>Email généré</CardTitle>
              <CardDescription>Prêt à copier dans votre client mail</CardDescription>
            </div>
            <Button variant="outline" size="sm" onClick={handleCopy}>
              {copied ? (
                <>
                  <Check className="mr-2 h-4 w-4" />
                  Copié
                </>
              ) : (
                <>
                  <Copy className="mr-2 h-4 w-4" />
                  Copier
                </>
              )}
            </Button>
          </CardHeader>
          <CardContent>
            <pre className="whitespace-pre-wrap rounded-lg bg-slate-50 p-4 text-sm leading-relaxed">
              {generatedEmail}
            </pre>
          </CardContent>
        </Card>
      )}

      {history.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-lg font-semibold">Historique (5 derniers)</h2>
          {history.map((entry) => (
            <Card key={entry.id}>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">
                  {entry.companyName} — {entry.contactName}
                </CardTitle>
                <CardDescription>
                  {entry.painPoint} · {formatCFA(entry.monthlyCosts)} ·{" "}
                  {new Date(entry.createdAt).toLocaleDateString("fr-FR")}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="line-clamp-3 text-sm text-muted-foreground">
                  {entry.body}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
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
