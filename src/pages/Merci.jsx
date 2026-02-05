import React from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Mail, ArrowRight, ShieldCheck } from "lucide-react";

export default function Merci() {
  const [params] = useSearchParams();
  const pack = params.get("pack") || "pack";
  const email = params.get("email") || ""; // optional if you pass it

  // ✅ REPLACE with your email:
  const YOUR_EMAIL = "TONEMAIL@exemple.com"; // <-- CHANGE THIS

  const subject = encodeURIComponent(`Brief ZeWebsite - ${pack}`);
  const body = encodeURIComponent(
    `Bonjour ZeWebsite,\n\nJe viens de payer le ${pack}.\n\n- Nom:\n- Niche:\n- Produits (liens / références):\n- Couleurs/DA:\n- Exemple de sites que j'aime:\n- Accès Shopify (email):\n\nMon email: ${email}\n\nMerci !`
  );

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-6">
      <div className="max-w-xl w-full rounded-3xl border border-white/10 bg-white/5 p-8">
        <div className="flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/5">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold">Paiement reçu ✅</h1>
            <p className="text-sm font-semibold text-white/70">Pack : {pack}</p>
          </div>
        </div>

        <p className="mt-5 text-white/70 text-sm leading-relaxed">
          Merci ! Je te contacte très vite par email pour valider le brief et lancer la création.
          Tu peux aussi m’envoyer ton brief maintenant.
        </p>

        <div className="mt-7 flex flex-col sm:flex-row gap-3">
          <a
            className="inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 font-extrabold bg-white text-black hover:opacity-90 transition"
            href={`mailto:${YOUR_EMAIL}?subject=${subject}&body=${body}`}
          >
            <Mail className="h-4 w-4" /> Envoyer mon brief <ArrowRight className="h-4 w-4" />
          </a>

          <Link
            className="inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 font-extrabold border border-white/15 bg-white/5 hover:bg-white/10 transition"
            to="/"
          >
            Retour au site
          </Link>
        </div>

        <p className="mt-5 text-xs font-semibold text-white/50">
          Astuce : dans Stripe Payment Link, mets la Redirect URL vers /merci?pack=classique ou /merci?pack=premium
        </p>
      </div>
    </div>
  );
}