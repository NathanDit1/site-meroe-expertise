import { verifierDemande } from "@/lib/demande";

const ECHEC = "La demande n'est pas partie. Réessayez dans quelques minutes.";

export async function POST(request: Request) {
  const brut: unknown = await request.json().catch(() => null);
  if (!brut || typeof brut !== "object" || Array.isArray(brut)) return Response.json({ message: ECHEC }, { status: 400 });

  // Champ invisible : seul un robot le remplit. On répond comme si tout allait bien.
  if ((brut as Record<string, unknown>).site) return Response.json({ ok: true });

  const d = verifierDemande(brut as Record<string, unknown>);
  if (!d.valide) return Response.json({ message: "Certains champs sont à corriger.", erreurs: d.erreurs }, { status: 422 });

  const { RESEND_API_KEY, CONTACT_FROM, CONTACT_TO } = process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM || !CONTACT_TO) {
    return Response.json(
      { message: "Le formulaire n'est pas encore relié à une boîte mail : votre demande n'a pas été envoyée." },
      { status: 503 },
    );
  }

  try {
    const envoi = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: CONTACT_TO,
        subject: d.profil === "copropriete" ? "Demande copropriété" : "Demande particulier",
        text: d.texte,
        ...(d.valeurs.email ? { reply_to: d.valeurs.email } : {}),
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!envoi.ok) {
      console.error("[contact] Resend a répondu", envoi.status);
      return Response.json({ message: ECHEC }, { status: 502 });
    }
  } catch (e) {
    console.error("[contact] envoi impossible", e instanceof Error ? e.name : e);
    return Response.json({ message: ECHEC }, { status: 502 });
  }
  return Response.json({ ok: true });
}
