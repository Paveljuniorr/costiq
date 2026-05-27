import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import type { PainPoint } from "@/stores/pitch-email-store";

const SYSTEM_PROMPT =
  "You are a B2B SaaS sales expert writing in French for the Cameroonian market. Be direct, professional, and quantify everything in CFA.";

export async function POST(request: Request) {
  try {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "ANTHROPIC_API_KEY non configurée." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const {
      companyName,
      contactName,
      contactTitle,
      painPoint,
      monthlyCosts,
    } = body as {
      companyName: string;
      contactName: string;
      contactTitle: string;
      painPoint: PainPoint;
      monthlyCosts: number;
    };

    if (!companyName || !contactName || !contactTitle || !painPoint || !monthlyCosts) {
      return NextResponse.json(
        { error: "Champs requis manquants." },
        { status: 400 }
      );
    }

    const roiAmount = Math.round(monthlyCosts * 0.03);
    const formattedCosts = new Intl.NumberFormat("fr-FR").format(monthlyCosts);
    const formattedRoi = new Intl.NumberFormat("fr-FR").format(roiAmount);

    const userPrompt = `Rédige un email de prospection B2B en français pour CostIQ (logiciel de pilotage des coûts).

Destinataire :
- Entreprise : ${companyName}
- Contact : ${contactName}, ${contactTitle}
- Point de douleur identifié : ${painPoint}
- Coûts mensuels estimés : ${formattedCosts} FCFA

Exigences :
1. Ouvrir avec une observation spécifique liée à leur douleur (${painPoint})
2. Inclure le calcul ROI : 3% de ${formattedCosts} FCFA = ${formattedRoi} FCFA de fuites récupérables par mois
3. Mentionner la certification Startup Act
4. Terminer par un CTA doux : demander une démo de 20 minutes
5. Ton professionnel, direct, adapté au marché camerounais
6. Ne pas inclure de ligne d'objet — uniquement le corps de l'email
7. Signer simplement "L'équipe CostIQ"`;

    const client = new Anthropic({ apiKey });
    const message = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: userPrompt }],
    });

    const textBlock = message.content.find((block) => block.type === "text");
    const email = textBlock?.type === "text" ? textBlock.text.trim() : "";

    if (!email) {
      return NextResponse.json(
        { error: "Réponse vide du modèle." },
        { status: 500 }
      );
    }

    return NextResponse.json({ email });
  } catch (error) {
    console.error("pitch-email error:", error);
    return NextResponse.json(
      { error: "Erreur lors de la génération de l'email." },
      { status: 500 }
    );
  }
}
