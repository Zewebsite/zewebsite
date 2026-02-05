import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  BadgePercent,
  Check,
  CreditCard,
  Lock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Timer,
  User,
  X,
} from "lucide-react";

const THEME = {
  cyan: "#00B8F0",
  cyan2: "#0BD3FF",
  blue: "#6878E8",
  dark: "#05070D",
};

const cn = (...c) => c.filter(Boolean).join(" ");

/**
 * ✅ REAL STRIPE FLOW (NO BACKEND):
 * - Use Stripe Payment Links for Classique + Premium
 * - Configure "After payment -> Redirect" in Stripe to:
 *    https://TON-DOMAINE.com/merci?pack=classique
 *    https://TON-DOMAINE.com/merci?pack=premium
 *
 * This landing:
 * - Shows 2 packs + comparison + about + fake reviews + footer
 * - Adds a “fake sale” effect (old price crossed + discount)
 * - When user clicks Acheter -> opens a real checkout step-by-step modal
 * - Final button redirects to Stripe Payment Link with prefilled_email
 */

function Container({ children, className }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)}>{children}</div>;
}

function Glass({ children, className }) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-[0_40px_140px_-120px_rgba(0,184,240,0.55)]",
        className
      )}
    >
      {children}
    </div>
  );
}

function PrimaryButton({ children, onClick, href, className }) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3 text-sm font-extrabold text-white transition hover:-translate-y-0.5";
  const style = {
    background: `linear-gradient(120deg, ${THEME.cyan}, ${THEME.blue})`,
    boxShadow: "0 30px 120px -70px rgba(0,184,240,0.95)",
  };
  if (href) {
    return (
      <a href={href} style={style} className={cn(base, className)}>
        {children} <ArrowRight className="h-4 w-4" />
      </a>
    );
  }
  return (
    <button onClick={onClick} style={style} className={cn(base, className)}>
      {children} <ArrowRight className="h-4 w-4" />
    </button>
  );
}

function GhostButton({ children, href, onClick, className }) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-extrabold text-white/90 backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/10";
  if (href) return <a href={href} className={cn(base, className)}>{children}</a>;
  return <button onClick={onClick} className={cn(base, className)}>{children}</button>;
}

function GlowBg() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:64px_64px]" />
      <motion.div
        className="absolute -left-32 -top-44 h-[680px] w-[680px] rounded-full blur-3xl"
        style={{ background: `radial-gradient(circle at 30% 30%, ${THEME.cyan2}, transparent 62%)` }}
        animate={{ x: [0, 28, -10, 0], y: [0, 12, 26, 0], opacity: [0.5, 0.85, 0.6, 0.5] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-44 top-10 h-[780px] w-[780px] rounded-full blur-3xl"
        style={{ background: `radial-gradient(circle at 55% 40%, ${THEME.blue}, transparent 62%)` }}
        animate={{ x: [0, -22, 12, 0], y: [0, 18, -12, 0], opacity: [0.4, 0.75, 0.5, 0.4] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        className="absolute left-0 right-0 top-0 h-[2px]"
        style={{ background: `linear-gradient(90deg, transparent, ${THEME.cyan}, ${THEME.blue}, transparent)`, opacity: 0.85 }}
      />
    </div>
  );
}

function Kpi({ label, value }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-center backdrop-blur">
      <div className="text-lg font-extrabold text-white">{value}</div>
      <div className="mt-1 text-xs font-semibold text-white/55">{label}</div>
    </div>
  );
}

function PriceLine({ oldPrice, newPrice, badge }) {
  return (
    <div className="mt-4 flex items-end justify-between gap-4">
      <div className="flex items-end gap-3">
        <div className="text-3xl font-extrabold text-white">{newPrice}</div>
        <div className="pb-1 text-sm font-extrabold text-white/40 line-through">{oldPrice}</div>
      </div>
      <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-extrabold text-white/80">
        <BadgePercent className="h-4 w-4" /> {badge}
      </div>
    </div>
  );
}

function Tick({ children }) {
  return (
    <li className="flex items-start gap-3 text-sm text-white/80">
      <span
        className="mt-0.5 grid h-6 w-6 flex-none place-items-center rounded-full"
        style={{ background: `linear-gradient(120deg, ${THEME.cyan}, ${THEME.blue})` }}
      >
        <Check className="h-4 w-4" />
      </span>
      <span className="leading-relaxed">{children}</span>
    </li>
  );
}

function SectionTitle({ kicker, title, desc }) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      {kicker ? (
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-extrabold text-white/75">
          <Sparkles className="h-4 w-4" /> {kicker}
        </div>
      ) : null}
      <h2 className="text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{title}</h2>
      {desc ? <p className="mt-3 text-pretty text-sm font-semibold text-white/65 sm:text-base">{desc}</p> : null}
    </div>
  );
}

function Modal({ open, onClose, children, title }) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm"
          onClick={onClose}
        >
          {/* ✅ Centering container (works on mobile) */}
          <div className="fixed inset-0 flex items-center justify-center p-3 sm:p-6">
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className={cn(
                "w-full max-w-2xl",
                // ✅ prevent overflow on small screens
                "max-h-[calc(100vh-24px)] sm:max-h-[calc(100vh-48px)]"
              )}
            >
              <Glass className="overflow-hidden">
                {/* Header stays fixed */}
                <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-4 py-3 sm:px-5 sm:py-4">
                  <div className="text-sm font-extrabold text-white">{title}</div>
                  <button
                    onClick={onClose}
                    className="rounded-2xl border border-white/10 bg-white/5 p-2 text-white/85 hover:bg-white/10"
                    aria-label="Fermer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* ✅ Scroll inside the modal (mobile-friendly) */}
                <div className="max-h-[calc(100vh-120px)] overflow-y-auto px-4 py-4 sm:px-5 sm:py-5">
                  {children}
                </div>
              </Glass>
            </motion.div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}


function StepPill({ active, done, children }) {
  return (
    <div
      className={cn(
        "rounded-full border px-3 py-1 text-xs font-extrabold",
        done ? "border-white/10 bg-white/10 text-white" : active ? "border-white/15 bg-white/5 text-white" : "border-white/10 bg-white/5 text-white/60"
      )}
    >
      {children}
    </div>
  );
}

// ✅ Build Stripe Payment Link URL with prefilled_email
function buildStripeUrl(baseUrl, data) {
  try {
    const u = new URL(baseUrl);
    if (data?.email) u.searchParams.set("prefilled_email", data.email);
    return u.toString();
  } catch {
    // if baseUrl not valid yet (e.g. "#"), return it as-is
    return baseUrl;
  }
}

export default function Landing() {
  // ===============================
  // ✅ REPLACE THESE WITH YOUR STRIPE PAYMENT LINKS
  // Example: https://buy.stripe.com/xxxxxxxxxxxxxxxx
  // ===============================
  const stripeClassique = "https://buy.stripe.com/XXXX_CLASSIQUE"; // <-- REPLACE
  const stripePremium = "https://buy.stripe.com/XXXX_PREMIUM";     // <-- REPLACE

  const nav = useMemo(
    () => [
      { label: "Packs", href: "#packs" },
      { label: "Comparaison", href: "#comparaison" },
      { label: "À propos", href: "#apropos" },
      { label: "Avis", href: "#avis" },
      { label: "Contact", href: "#contact" },
    ],
    []
  );

  const [mobile, setMobile] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [selectedPack, setSelectedPack] = useState(null); // "classique" | "premium"
  const [step, setStep] = useState(1);

  const [form, setForm] = useState({
    pack: "classique",
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    country: "France",
    payment: "card", // card | paypal (visual only)
  });

  const packs = {
    classique: {
      key: "classique",
      name: "Pack Classique",
      delivery: "Livraison : 1 à 2 jours",
      oldPrice: "149€",
      newPrice: "97€",
      discount: "-35%",
      short: "Template optimisé + configuration essentielle",
      bullets: [
        "Installation Shopify + configuration",
        "Template premium ajusté à ta DA",
        "Pages essentielles (Accueil, Produits, Contact)",
        "Paiement + livraison configurés",
      ],
    },
    premium: {
      key: "premium",
      name: "Pack Premium",
      delivery: "Livraison : 1 à 2 semaines",
      oldPrice: "499€",
      newPrice: "249€",
      discount: "-50%",
      short: "Design unique + sections codées + produits intégrés",
      bullets: [
        "Design 100% personnalisé (DA ZeWebsite)",
        "Sections sur-mesure (Liquid/HTML/CSS)",
        "3 à 10 produits intégrés (selon brief)",
        "Support 7 jours après livraison",
      ],
    },
  };

  const currentPack = selectedPack ? packs[selectedPack] : packs.classique;

  function openCheckout(packKey) {
    setSelectedPack(packKey);
    setForm((f) => ({ ...f, pack: packKey }));
    setStep(1);
    setCheckoutOpen(true);
  }

  function next() {
    setStep((s) => Math.min(4, s + 1));
  }
  function prev() {
    setStep((s) => Math.max(1, s - 1));
  }

  // ✅ Final stripe URL based on pack + email
  const stripeUrlFinal =
    currentPack.key === "classique"
      ? buildStripeUrl(stripeClassique, form)
      : buildStripeUrl(stripePremium, form);

  return (
    <div
      className="relative min-h-screen overflow-hidden text-white"
      style={{
        background: `radial-gradient(1200px 800px at 30% 10%, rgba(0,184,240,0.10), transparent 60%), radial-gradient(1200px 800px at 70% 20%, rgba(104,120,232,0.12), transparent 60%), ${THEME.dark}`,
      }}
    >
      <GlowBg />

      {/* NAV */}
      <div className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-black/30 backdrop-blur-xl">
        <Container>
          <div className="flex h-[74px] items-center justify-between">
            <a href="#" className="flex items-center gap-3">
              <div className="relative grid h-12 w-12 place-items-center rounded-3xl border border-white/10 bg-white/5">
                <img src="/logo-zewebsite.png" className="h-8 w-8 object-contain" alt="ZeWebsite" />
              </div>
              <div className="hidden sm:block">
                <div className="text-sm font-extrabold">ZeWebsite</div>
                <div className="text-xs font-semibold text-white/55">Shopify Studio</div>
              </div>
            </a>

            <div className="hidden md:flex">
              <div className="relative">
                <div
                  aria-hidden
                  className="absolute -inset-1 rounded-[999px] blur-lg opacity-70"
                  style={{ background: "linear-gradient(120deg, rgba(0,184,240,0.35), rgba(104,120,232,0.35))" }}
                />
                <div className="relative flex items-center gap-1 rounded-[999px] border border-white/10 bg-black/35 p-1 backdrop-blur-2xl">
                  {nav.map((n) => (
                    <a
                      key={n.href}
                      href={n.href}
                      className="rounded-[999px] px-5 py-2 text-sm font-extrabold text-white/70 transition hover:bg-white/10 hover:text-white"
                    >
                      {n.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-3">
              <GhostButton href="#contact">
                <Mail className="h-4 w-4" /> Contact
              </GhostButton>
              <PrimaryButton onClick={() => openCheckout("classique")}>Acheter</PrimaryButton>
            </div>

            <button
              className="md:hidden rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-extrabold"
              onClick={() => setMobile(true)}
            >
              Menu
            </button>
          </div>
        </Container>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobile ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
            onClick={() => setMobile(false)}
          >
            <motion.div
              initial={{ y: 14, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 14, opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="absolute left-3 right-3 top-3 rounded-3xl border border-white/10 bg-black/70 p-5 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <div className="text-sm font-extrabold">Navigation</div>
                <button
                  className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-extrabold"
                  onClick={() => setMobile(false)}
                >
                  Fermer
                </button>
              </div>
              <div className="mt-4 grid gap-3">
                {nav.map((n) => (
                  <a
                    key={n.href}
                    href={n.href}
                    onClick={() => setMobile(false)}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-extrabold"
                  >
                    {n.label}
                  </a>
                ))}
                <button
                  onClick={() => {
                    setMobile(false);
                    openCheckout("classique");
                  }}
                  className="rounded-2xl px-4 py-3 text-center text-sm font-extrabold"
                  style={{ background: `linear-gradient(120deg, ${THEME.cyan}, ${THEME.blue})` }}
                >
                  Acheter
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* HERO */}
      <header className="relative pt-28">
        <Container className="py-12 sm:py-16 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-extrabold text-white/75">
                <Timer className="h-4 w-4" /> Promo limitée • Packs ZeWebsite
              </div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mt-6 text-balance text-4xl font-extrabold tracking-tight sm:text-5xl"
              >
                Une page. Deux packs.
                <span
                  className="block"
                  style={{
                    background: `linear-gradient(120deg, ${THEME.cyan2}, ${THEME.blue})`,
                    WebkitBackgroundClip: "text",
                    color: "transparent",
                  }}
                >
                  Achat simple, résultat premium.
                </span>
              </motion.h1>

              <p className="mt-4 max-w-xl text-sm font-semibold text-white/65 sm:text-base">
                Tu choisis ton pack → tu payes sur Stripe → je te contacte pour le brief → livraison selon délai.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <PrimaryButton onClick={() => openCheckout("classique")}>Acheter Classique</PrimaryButton>
                <GhostButton onClick={() => openCheckout("premium")}>Acheter Premium</GhostButton>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <Kpi label="Classique" value="1–2 jours" />
                <Kpi label="Premium" value="1–2 semaines" />
                <Kpi label="Paiement" value="Stripe" />
                <Kpi label="Rendu" value="Premium" />
              </div>
            </div>

            {/* Right cards */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06 }}
              className="relative"
            >
              <div
                className="absolute -inset-6 rounded-[40px] blur-2xl opacity-80"
                style={{
                  background: `radial-gradient(circle at 30% 20%, rgba(0,184,240,0.32), transparent 60%), radial-gradient(circle at 70% 60%, rgba(104,120,232,0.28), transparent 55%)`,
                }}
              />

              <div className="relative grid gap-4">
                <Glass className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-extrabold">Pack Classique</div>
                    <div className="text-xs font-extrabold text-white/55">1–2 jours</div>
                  </div>
                  <PriceLine oldPrice={packs.classique.oldPrice} newPrice={packs.classique.newPrice} badge={packs.classique.discount} />
                  <div className="mt-3 text-sm font-semibold text-white/65">{packs.classique.short}</div>
                  <div className="mt-5">
                    <PrimaryButton onClick={() => openCheckout("classique")} className="w-full">
                      Acheter Classique
                    </PrimaryButton>
                  </div>
                </Glass>

                <Glass className="p-6 border-white/15 bg-white/[0.06]">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-extrabold">Pack Premium</div>
                    <div className="text-xs font-extrabold text-white/55">1–2 semaines</div>
                  </div>
                  <PriceLine oldPrice={packs.premium.oldPrice} newPrice={packs.premium.newPrice} badge={packs.premium.discount} />
                  <div className="mt-3 text-sm font-semibold text-white/65">{packs.premium.short}</div>
                  <div className="mt-5">
                    <PrimaryButton onClick={() => openCheckout("premium")} className="w-full">
                      Acheter Premium
                    </PrimaryButton>
                  </div>
                </Glass>
              </div>
            </motion.div>
          </div>
        </Container>
      </header>

      {/* PACKS */}
      <section id="packs" className="relative py-14 sm:py-16">
        <Container>
          <SectionTitle kicker="Packs" title="Choisis ton pack" desc="Effet promo (prix barré) + délais clairement affichés." />

          <div className="grid gap-6 lg:grid-cols-2">
            <Glass className="relative overflow-hidden p-7 sm:p-8">
              <div
                aria-hidden
                className="absolute -right-28 -top-28 h-72 w-72 rounded-full blur-3xl opacity-40"
                style={{ background: `radial-gradient(circle, ${THEME.cyan}, transparent 62%)` }}
              />
              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xl font-extrabold">Pack Classique</div>
                    <div className="mt-1 text-sm font-semibold text-white/65">{packs.classique.delivery}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-extrabold text-white/70">OFFRE FLASH</div>
                    <div className="mt-1">
                      <span className="text-sm font-extrabold text-white/40 line-through">{packs.classique.oldPrice}</span>
                      <span className="ml-2 text-2xl font-extrabold">{packs.classique.newPrice}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />

                <ul className="mt-5 space-y-3">
                  {packs.classique.bullets.map((b) => (
                    <Tick key={b}>{b}</Tick>
                  ))}
                </ul>

                <div className="mt-7 grid gap-3">
                  <PrimaryButton onClick={() => openCheckout("classique")} className="w-full">
                    Acheter (Classique)
                  </PrimaryButton>
                  <div className="flex items-center justify-center gap-2 text-xs font-semibold text-white/55">
                    <Lock className="h-4 w-4" /> Paiement sécurisé • reçu Stripe
                  </div>
                </div>
              </div>
            </Glass>

            <Glass className="relative overflow-hidden p-7 sm:p-8 border-white/15 bg-white/[0.06]">
              <div
                aria-hidden
                className="absolute -right-28 -top-28 h-72 w-72 rounded-full blur-3xl opacity-55"
                style={{ background: `radial-gradient(circle, ${THEME.blue}, transparent 62%)` }}
              />
              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xl font-extrabold">Pack Premium</div>
                    <div className="mt-1 text-sm font-semibold text-white/65">{packs.premium.delivery}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-extrabold text-white/70">SUR-MESURE</div>
                    <div className="mt-1">
                      <span className="text-sm font-extrabold text-white/40 line-through">{packs.premium.oldPrice}</span>
                      <span className="ml-2 text-2xl font-extrabold">{packs.premium.newPrice}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />

                <ul className="mt-5 space-y-3">
                  {packs.premium.bullets.map((b) => (
                    <Tick key={b}>{b}</Tick>
                  ))}
                </ul>

                <div className="mt-7 grid gap-3">
                  <PrimaryButton onClick={() => openCheckout("premium")} className="w-full">
                    Acheter (Premium)
                  </PrimaryButton>
                  <div className="flex items-center justify-center gap-2 text-xs font-semibold text-white/55">
                    <ShieldCheck className="h-4 w-4" /> Brief inclus • support 7 jours
                  </div>
                </div>
              </div>
            </Glass>
          </div>
        </Container>
      </section>

      {/* COMPARAISON */}
      <section id="comparaison" className="relative py-14 sm:py-16">
        <Container>
          <SectionTitle kicker="Comparaison" title="Classique vs Premium" desc="Comparaison directe, simple." />

          <Glass className="overflow-hidden">
            <div className="grid grid-cols-3 border-b border-white/10 bg-white/[0.04]">
              <div className="px-5 py-4 text-sm font-extrabold text-white/70">Inclus</div>
              <div className="px-5 py-4 text-sm font-extrabold">Classique</div>
              <div className="px-5 py-4 text-sm font-extrabold">Premium</div>
            </div>

            {[
              ["Délai", "1 à 2 jours", "1 à 2 semaines"],
              ["Design", "Template optimisé", "Sur-mesure (DA unique)"],
              ["Pages", "Essentielles", "Essentielles + sections sur-mesure"],
              ["Produits intégrés", "1", "3 à 10"],
              ["Paiement / Livraison", "Oui", "Oui"],
              ["Support", "Basique", "7 jours"],
            ].map((row, idx) => (
              <div key={idx} className="grid grid-cols-3 border-b border-white/10 last:border-b-0">
                <div className="px-5 py-4 text-sm font-semibold text-white/70">{row[0]}</div>
                <div className="px-5 py-4 text-sm font-semibold text-white">{row[1]}</div>
                <div className="px-5 py-4 text-sm font-semibold text-white">{row[2]}</div>
              </div>
            ))}
          </Glass>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <PrimaryButton onClick={() => openCheckout("classique")}>Acheter Classique</PrimaryButton>
            <GhostButton onClick={() => openCheckout("premium")}>Acheter Premium</GhostButton>
          </div>
        </Container>
      </section>

      {/* A PROPOS */}
      <section id="apropos" className="relative py-14 sm:py-16">
        <Container>
          <SectionTitle
            kicker="À propos"
            title="ZeWebsite"
            desc="Dev web & concepteur Shopify — objectif : un rendu premium et une boutique claire qui inspire confiance."
          />

          <div className="grid gap-6 lg:grid-cols-3">
            <Glass className="p-7">
              <div className="flex items-start gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/5">
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-extrabold">Conception propre</div>
                  <div className="mt-2 text-sm font-semibold text-white/65">
                    Structure, lisibilité, parcours d’achat : pensé pour convertir.
                  </div>
                </div>
              </div>
            </Glass>

            <Glass className="p-7">
              <div className="flex items-start gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/5">
                  <CreditCard className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-extrabold">Paramétrage</div>
                  <div className="mt-2 text-sm font-semibold text-white/65">
                    Paiement, livraison, pages essentielles : base prête à vendre.
                  </div>
                </div>
              </div>
            </Glass>

            <Glass className="p-7">
              <div className="flex items-start gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/5">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-extrabold">Accompagnement</div>
                  <div className="mt-2 text-sm font-semibold text-white/65">
                    Premium inclut 7 jours de support après livraison.
                  </div>
                </div>
              </div>
            </Glass>
          </div>
        </Container>
      </section>

      {/* AVIS (FAKE) */}
      <section id="avis" className="relative py-14 sm:py-16">
        <Container>
          <SectionTitle kicker="Avis" title="Ce qu’ils disent" desc="Avis d’exemple — remplace ensuite par tes vrais avis." />
          <div className="grid gap-6 lg:grid-cols-3">
            {[
              { name: "Sarah", role: "E-commerce", text: "Rendu très propre, on sent la qualité. J’ai pu lancer rapidement." },
              { name: "Nassim", role: "Marque", text: "Le Premium est vraiment sur-mesure. Le design fait pro direct." },
              { name: "Julie", role: "Services", text: "Process simple, communication claire. Très satisfait du résultat." },
            ].map((t) => (
              <Glass key={t.name} className="p-7">
                <div className="text-sm font-extrabold">{t.name}</div>
                <div className="text-xs font-semibold text-white/55">{t.role}</div>
                <p className="mt-3 text-sm font-semibold text-white/70">“{t.text}”</p>
              </Glass>
            ))}
          </div>
        </Container>
      </section>

      {/* CONTACT (simple) */}
      <section id="contact" className="relative py-14 sm:py-16">
        <Container>
          <SectionTitle kicker="Contact" title="Une question ?" desc="Laisse ton email et ton besoin. (Tu peux brancher Formspree après)" />

          <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
            <Glass className="p-7">
              <form
                className="grid gap-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Contact demo. Si tu veux, je te branche Formspree/Make/Zapier avec Stripe.");
                }}
              >
                <label className="grid gap-2 text-sm font-extrabold">
                  Email
                  <input
                    type="email"
                    required
                    className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none focus:border-white/20"
                    placeholder="ton@email.com"
                  />
                </label>
                <label className="grid gap-2 text-sm font-extrabold">
                  Message
                  <textarea
                    required
                    className="min-h-[120px] rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none focus:border-white/20"
                    placeholder="Pack souhaité + niche + nombre de produits + délai"
                  />
                </label>
                <div className="flex items-center justify-between">
                  <button
                    className="inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3 text-sm font-extrabold text-white transition hover:-translate-y-0.5"
                    style={{ background: `linear-gradient(120deg, ${THEME.cyan}, ${THEME.blue})` }}
                  >
                    Envoyer <ArrowRight className="h-4 w-4" />
                  </button>
                  <div className="flex items-center gap-2 text-xs font-semibold text-white/55">
                    <Lock className="h-4 w-4" /> Données privées
                  </div>
                </div>
              </form>
            </Glass>

            <div className="grid gap-6">
              <Glass className="p-7">
                <div className="flex items-start gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/5">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-extrabold">Réponse rapide</div>
                    <div className="mt-2 text-sm font-semibold text-white/65">
                      Je réponds avec un plan clair selon ton pack.
                    </div>
                  </div>
                </div>
              </Glass>

              <Glass className="p-7">
                <div className="flex items-start gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/5">
                    <CreditCard className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-extrabold">Paiement</div>
                    <div className="mt-2 text-sm font-semibold text-white/65">
                      Stripe (CB) — reçu immédiat après achat.
                    </div>
                  </div>
                </div>
              </Glass>
            </div>
          </div>
        </Container>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-black/25 py-10 backdrop-blur-xl">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <img src="/logo-zewebsite.png" alt="ZeWebsite" className="h-10 w-10 object-contain" />
              <div>
                <div className="text-sm font-extrabold">ZeWebsite</div>
                <div className="text-xs font-semibold text-white/55">Shopify Studio</div>
              </div>
            </div>
            <div className="text-xs font-semibold text-white/45">© {new Date().getFullYear()} ZeWebsite</div>
          </div>
        </Container>
      </footer>

      {/* CHECKOUT (REAL -> Stripe redirect at final step) */}
      <Modal open={checkoutOpen} onClose={() => setCheckoutOpen(false)} title={`Achat — ${currentPack.name}`}>
        <div className="flex flex-wrap items-center gap-2">
          <StepPill active={step === 1} done={step > 1}>1. Pack</StepPill>
          <StepPill active={step === 2} done={step > 2}>2. Coordonnées</StepPill>
          <StepPill active={step === 3} done={step > 3}>3. Paiement</StepPill>
          <StepPill active={step === 4} done={false}>4. Stripe</StepPill>
        </div>

        <div className="mt-5 grid gap-4">
          {step === 1 ? (
            <Glass className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-sm font-extrabold">Sélection du pack</div>
                  <div className="mt-1 text-sm font-semibold text-white/65">Choisis ton pack.</div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-extrabold text-white/70">TOTAL</div>
                  <div className="mt-1 text-2xl font-extrabold">{currentPack.newPrice}</div>
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {Object.values(packs).map((p) => (
                  <button
                    key={p.key}
                    onClick={() => {
                      setSelectedPack(p.key);
                      setForm((f) => ({ ...f, pack: p.key }));
                    }}
                    className={cn(
                      "rounded-3xl border p-4 text-left transition",
                      form.pack === p.key ? "border-white/20 bg-white/10" : "border-white/10 bg-white/5 hover:bg-white/10"
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-extrabold">{p.name}</div>
                      <div className="text-xs font-extrabold text-white/60">{p.discount}</div>
                    </div>
                    <div className="mt-2 text-xs font-semibold text-white/55">{p.delivery}</div>
                    <div className="mt-2 flex items-end gap-2">
                      <div className="text-xl font-extrabold">{p.newPrice}</div>
                      <div className="text-xs font-extrabold text-white/40 line-through">{p.oldPrice}</div>
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-semibold text-white/55">
                  <Lock className="h-4 w-4" /> Paiement sécurisé
                </div>
                <PrimaryButton onClick={next}>Continuer</PrimaryButton>
              </div>
            </Glass>
          ) : null}

          {step === 2 ? (
            <Glass className="p-5">
              <div className="text-sm font-extrabold">Coordonnées</div>
              <div className="mt-1 text-sm font-semibold text-white/65">Email requis (prérempli sur Stripe).</div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <label className="grid gap-2 text-xs font-extrabold text-white/70">
                  Nom complet
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" />
                    <input
                      value={form.fullName}
                      onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))}
                      required
                      className="w-full rounded-2xl border border-white/10 bg-black/40 py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-white/20"
                      placeholder="Ex: Yassine"
                    />
                  </div>
                </label>

                <label className="grid gap-2 text-xs font-extrabold text-white/70">
                  Email
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" />
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      required
                      className="w-full rounded-2xl border border-white/10 bg-black/40 py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-white/20"
                      placeholder="ton@email.com"
                    />
                  </div>
                </label>

                <label className="grid gap-2 text-xs font-extrabold text-white/70">
                  Téléphone (optionnel)
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" />
                    <input
                      value={form.phone}
                      onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                      className="w-full rounded-2xl border border-white/10 bg-black/40 py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-white/20"
                      placeholder="(+33) ..."
                    />
                  </div>
                </label>

                <label className="grid gap-2 text-xs font-extrabold text-white/70">
                  Ville (optionnel)
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" />
                    <input
                      value={form.city}
                      onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}
                      className="w-full rounded-2xl border border-white/10 bg-black/40 py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-white/20"
                      placeholder="Paris"
                    />
                  </div>
                </label>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <GhostButton onClick={prev}>Retour</GhostButton>
                <PrimaryButton onClick={next}>Continuer</PrimaryButton>
              </div>
            </Glass>
          ) : null}

          {step === 3 ? (
            <Glass className="p-5">
              <div className="text-sm font-extrabold">Récap & paiement</div>
              <div className="mt-1 text-sm font-semibold text-white/65">Tu vas être redirigé vers Stripe.</div>

              <div className="mt-4 rounded-3xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-extrabold text-white/60">RÉCAP</div>
                    <div className="mt-1 text-sm font-extrabold">{currentPack.name}</div>
                    <div className="mt-1 text-xs font-semibold text-white/55">{currentPack.delivery}</div>
                    <div className="mt-1 text-xs font-semibold text-white/55">Email: {form.email}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-extrabold text-white/60">TOTAL</div>
                    <div className="mt-1 text-2xl font-extrabold">{currentPack.newPrice}</div>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <GhostButton onClick={prev}>Retour</GhostButton>
                <PrimaryButton onClick={next}>Aller à Stripe</PrimaryButton>
              </div>

              <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-white/55">
                <Lock className="h-4 w-4" /> Paiement sécurisé Stripe (CB / Apple Pay / Google Pay selon appareil)
              </div>
            </Glass>
          ) : null}

          {step === 4 ? (
            <Glass className="p-5">
              <div className="text-sm font-extrabold">Redirection vers Stripe</div>
              <p className="mt-2 text-sm font-semibold text-white/65">
                Clique sur “Payer sur Stripe”. Ton email sera pré-rempli.
              </p>

              <div className="mt-4 rounded-3xl border border-white/10 bg-white/5 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-extrabold text-white/60">PACK</div>
                    <div className="mt-1 text-sm font-extrabold">{currentPack.name}</div>
                    <div className="mt-1 text-xs font-semibold text-white/55">{currentPack.delivery}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-extrabold text-white/60">TOTAL</div>
                    <div className="mt-1 text-2xl font-extrabold">{currentPack.newPrice}</div>
                  </div>
                </div>
              </div>

              <div className="mt-5 grid gap-3">
                {/* ✅ REAL PAYMENT BUTTON -> Stripe Payment Link */}
                <PrimaryButton href={stripeUrlFinal} className="w-full">
                  Payer sur Stripe
                </PrimaryButton>

                <GhostButton onClick={() => setCheckoutOpen(false)} className="w-full">
                  Fermer
                </GhostButton>

                <div className="flex items-center justify-center gap-2 text-xs font-semibold text-white/55">
                  <Lock className="h-4 w-4" /> Après paiement : redirection vers /merci (à configurer dans Stripe)
                </div>
              </div>

              <div className="mt-4 text-xs font-semibold text-white/45">
                ⚠️ IMPORTANT : Dans Stripe Payment Link → “After payment” → “Redirect” → mets :<br />
                - https://TON-DOMAINE.com/merci?pack=classique<br />
                - https://TON-DOMAINE.com/merci?pack=premium
              </div>
            </Glass>
          ) : null}
        </div>
      </Modal>

      {/* Mobile bottom CTA */}
      <div className="fixed bottom-4 left-0 right-0 z-40 mx-auto w-full max-w-md px-4 md:hidden">
        <div className="rounded-3xl border border-white/10 bg-black/55 p-3 backdrop-blur-2xl shadow-2xl">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="truncate text-sm font-extrabold">Promo limitée</div>
              <div className="truncate text-xs font-semibold text-white/55">Acheter un pack</div>
            </div>
            <button
              onClick={() => openCheckout("classique")}
              className="inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm font-extrabold"
              style={{ background: `linear-gradient(120deg, ${THEME.cyan}, ${THEME.blue})` }}
            >
              Acheter
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}