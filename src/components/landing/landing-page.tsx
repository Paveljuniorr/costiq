import Link from "next/link";
import {
  ArrowRight,
  Shield,
  TrendingDown,
  Zap,
  AlertTriangle,
  Truck,
  Factory,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <LandingNav />
      <HeroSection />
      <PainSection />
      <HowItWorksSection />
      <DemoPreviewSection />
      <StartupActSection />
      <CTASection />
      <LandingFooter />
    </div>
  );
}

function LandingNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-emerald-500 text-sm font-bold text-white">
            CQ
          </div>
          <span className="text-xl font-bold tracking-tight">CostIQ</span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-slate-600 md:flex">
          <a href="#probleme" className="hover:text-slate-900">
            Le problème
          </a>
          <a href="#solution" className="hover:text-slate-900">
            Solution
          </a>
          <a href="#demo" className="hover:text-slate-900">
            Démo
          </a>
        </nav>
        <div className="flex items-center gap-3">
          <Button variant="ghost" asChild className="hidden sm:inline-flex">
            <Link href="/app">Connexion</Link>
          </Button>
          <Button asChild className="bg-gradient-to-r from-blue-600 to-blue-700 shadow-lg shadow-blue-500/25">
            <Link href="/app/onboarding">
              Démarrer gratuitement
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="hero-glow grid-pattern relative overflow-hidden pt-16 pb-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-sm font-medium text-emerald-800">
            <Shield className="h-4 w-4" />
            Certifié Startup Act Cameroun
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Arrêtez de perdre{" "}
            <span className="text-gradient">3% de vos coûts</span> chaque mois
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-slate-600 sm:text-xl">
            CostIQ détecte les fuites de coûts, les dettes fournisseurs et les
            pertes d&apos;inventaire — en temps réel, en francs CFA, pour les
            entreprises camerounaises.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              asChild
              className="h-12 px-8 bg-gradient-to-r from-blue-600 to-blue-700 text-base shadow-xl shadow-blue-500/30"
            >
              <Link href="/app/onboarding">
                Voir ma fuite estimée
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="h-12 px-8 text-base">
              <Link href="/app">Voir le tableau de bord démo</Link>
            </Button>
          </div>
          <p className="mt-4 text-sm text-slate-500">
            Configuration en 4 minutes · Sans carte bancaire
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-3 gap-4 sm:gap-6">
          <StatPill label="Fuites détectées" value="3%" accent />
          <StatPill label="Entreprises pilotes" value="12+" />
          <StatPill label="Économies moyennes" value="18M FCFA/mois" />
        </div>
      </div>
    </section>
  );
}

function StatPill({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border p-4 text-center sm:p-6 ${
        accent
          ? "border-red-200 bg-gradient-to-br from-red-50 to-orange-50"
          : "border-slate-200 bg-white shadow-sm"
      }`}
    >
      <p
        className={`text-2xl font-bold sm:text-3xl ${
          accent ? "text-red-600" : "text-slate-900"
        }`}
      >
        {value}
      </p>
      <p className="mt-1 text-xs text-slate-500 sm:text-sm">{label}</p>
    </div>
  );
}

function PainSection() {
  const pains = [
    {
      icon: AlertTriangle,
      title: "Dettes fournisseurs invisibles",
      desc: "Vous payez en retard sans voir l'impact sur votre trésorerie et votre équité.",
      color: "text-amber-600 bg-amber-50 border-amber-100",
    },
    {
      icon: TrendingDown,
      title: "Pertes d'inventaire",
      desc: "Écarts stock comptable vs réel — souvent 2 à 5% du chiffre d'affaires.",
      color: "text-red-600 bg-red-50 border-red-100",
    },
    {
      icon: Truck,
      title: "Délais de paiement",
      desc: "Fournisseurs à 30, 60, 90 jours — impossible à suivre dans Excel.",
      color: "text-blue-600 bg-blue-50 border-blue-100",
    },
    {
      icon: Factory,
      title: "Coûts non catégorisés",
      desc: "Matières premières, énergie, main d'œuvre mélangés — aucune visibilité.",
      color: "text-emerald-600 bg-emerald-50 border-emerald-100",
    },
  ];

  return (
    <section id="probleme" className="bg-slate-900 py-20 text-white">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Le DAF camerounais perd en moyenne{" "}
            <span className="text-red-400">3% par mois</span>
          </h2>
          <p className="mt-4 text-slate-400">
            Sans outil dédié, les fuites passent inaperçues jusqu&apos;à la clôture
            comptable — quand il est trop tard.
          </p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {pains.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border border-slate-700 bg-slate-800/50 p-6 transition hover:border-slate-600"
            >
              <div
                className={`inline-flex rounded-xl border p-3 ${p.color}`}
              >
                <p.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-slate-400">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    {
      num: "01",
      title: "Connectez vos coûts",
      desc: "Catégories, fournisseurs, volumes mensuels en FCFA.",
    },
    {
      num: "02",
      title: "Détection automatique",
      desc: "CostIQ identifie les écarts, retards et anomalies.",
    },
    {
      num: "03",
      title: "Agissez avant la clôture",
      desc: "Tableau de bord en temps réel pour le comité de direction.",
    },
  ];

  return (
    <section id="solution" className="py-20">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-center text-3xl font-bold sm:text-4xl">
          Comment ça marche
        </h2>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.num} className="relative text-center">
              <span className="text-5xl font-black text-blue-100">{s.num}</span>
              <h3 className="mt-2 text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-slate-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DemoPreviewSection() {
  return (
    <section id="demo" className="bg-gradient-to-b from-slate-50 to-white py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-200/50">
          <div className="flex items-center gap-2 border-b bg-slate-100 px-4 py-3">
            <div className="h-3 w-3 rounded-full bg-red-400" />
            <div className="h-3 w-3 rounded-full bg-amber-400" />
            <div className="h-3 w-3 rounded-full bg-emerald-400" />
            <span className="ml-2 text-xs text-slate-500">
              CostIQ — Tableau de bord CICAM (démo)
            </span>
          </div>
          <div className="grid gap-6 p-6 lg:grid-cols-3">
            <DemoMetric
              label="Fuites estimées"
              value="2 400 000 FCFA"
              sub="3% du volume mensuel"
              variant="danger"
            />
            <DemoMetric
              label="Dettes fournisseurs"
              value="15 000 000 FCFA"
              sub="3 factures en retard"
              variant="warning"
            />
            <DemoMetric
              label="Catégories actives"
              value="5"
              sub="Matières, Énergie, MO…"
              variant="success"
            />
          </div>
          <div className="border-t bg-slate-50 p-6">
            <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Répartition des coûts
            </p>
            <div className="space-y-3">
              {[
                { label: "Matières premières", pct: 42 },
                { label: "Main d'œuvre", pct: 28 },
                { label: "Énergie", pct: 15 },
                { label: "Logistique", pct: 10 },
                { label: "Fournisseurs", pct: 5 },
              ].map((bar) => (
                <div key={bar.label} className="flex items-center gap-3">
                  <span className="w-36 shrink-0 text-sm text-slate-600">
                    {bar.label}
                  </span>
                  <div className="h-3 flex-1 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 to-emerald-500"
                      style={{ width: `${bar.pct}%` }}
                    />
                  </div>
                  <span className="w-10 text-right text-sm font-medium text-slate-700">
                    {bar.pct}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DemoMetric({
  label,
  value,
  sub,
  variant,
}: {
  label: string;
  value: string;
  sub: string;
  variant: "danger" | "warning" | "success";
}) {
  const styles = {
    danger: "border-red-100 bg-red-50",
    warning: "border-amber-100 bg-amber-50",
    success: "border-emerald-100 bg-emerald-50",
  };
  const valueStyles = {
    danger: "text-red-700",
    warning: "text-amber-700",
    success: "text-emerald-700",
  };

  return (
    <div className={`rounded-xl border p-4 ${styles[variant]}`}>
      <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
        {label}
      </p>
      <p className={`mt-1 text-xl font-bold ${valueStyles[variant]}`}>{value}</p>
      <p className="mt-1 text-xs text-slate-500">{sub}</p>
    </div>
  );
}

function StartupActSection() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-4xl px-4">
        <div className="flex flex-col items-center gap-6 rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-50 to-blue-50 p-8 text-center sm:flex-row sm:text-left">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-white">
            <Shield className="h-8 w-8" />
          </div>
          <div>
            <h3 className="text-xl font-bold">Certifié Startup Act</h3>
            <p className="mt-2 text-slate-600">
              CostIQ est une solution locale, conforme aux exigences des
              entreprises camerounaises et des investisseurs institutionnels.
            </p>
          </div>
          <Button asChild className="shrink-0">
            <Link href="/app/onboarding">Commencer</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="bg-gradient-to-r from-blue-700 to-blue-900 py-20 text-white">
      <div className="mx-auto max-w-3xl px-4 text-center">
        <Zap className="mx-auto h-12 w-12 text-amber-300" />
        <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
          Découvrez combien vous perdez ce mois-ci
        </h2>
        <p className="mt-4 text-blue-100">
          Configuration en 4 étapes. Résultat immédiat sur votre tableau de
          bord personnalisé.
        </p>
        <Button
          size="lg"
          asChild
          className="mt-8 h-12 bg-white px-8 text-base text-blue-700 hover:bg-blue-50"
        >
          <Link href="/app/onboarding">
            Lancer l&apos;onboarding gratuit
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </div>
    </section>
  );
}

function LandingFooter() {
  return (
    <footer className="border-t py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-xs font-bold text-white">
            CQ
          </div>
          <span className="font-semibold">CostIQ</span>
          <span className="text-slate-400">· Yaoundé, Cameroun</span>
        </div>
        <div className="flex gap-6 text-sm text-slate-500">
          <Link href="/app" className="hover:text-slate-900">
            Application
          </Link>
          <Link href="/app/onboarding" className="hover:text-slate-900">
            Onboarding
          </Link>
          <Link
            href="/app/tools/pitch-email"
            className="hover:text-slate-900"
          >
            Outils internes
          </Link>
        </div>
        <p className="text-sm text-slate-400">© 2026 CostIQ. Tous droits réservés.</p>
      </div>
    </footer>
  );
}
