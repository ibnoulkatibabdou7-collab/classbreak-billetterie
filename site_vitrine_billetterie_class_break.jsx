import React, { useEffect, useMemo, useState } from "react";

// === CONFIG (modifiez ces valeurs) ===
const CONFIG = {
  eventName: "CLASS’BREAK – Soirée Escape Game",
  dateISO: "2026-04-15T18:00:00+02:00", // 15 avril 2026, 18:00 (Europe/Paris)
  doorsTime: "18:00",
  gameStartTime: "18:30",
  location: "Campus René Cassin, Lyon",
  basePrice: 8, // €
  premiumPrice: 17, // € (optionnel si vous ajoutez buffet + musique + remise de prix)
  capacity: 100,
  contactEmail: "contact@campus-rc.example",
  formLink: "https://docs.google.com/forms/d/FORM_ID", // Remplacez par votre lien Google Form/Billetterie
  instagram: "https://instagram.com/renecassin_campus",
};

// Utilitaires
const formatDateLong = (iso) =>
  new Date(iso).toLocaleString("fr-FR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

function useCountdown(targetISO) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const target = useMemo(() => new Date(targetISO), [targetISO]);
  const diff = Math.max(0, target - now);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, isOver: diff <= 0 };
}

function Stat({ label, value }) {
  return (
    <div className="flex flex-col items-center p-4 rounded-2xl bg-white/70 backdrop-blur shadow">
      <div className="text-3xl font-bold">{value}</div>
      <div className="text-sm text-gray-600">{label}</div>
    </div>
  );
}

function Pill({ children }) {
  return (
    <span className="px-3 py-1 text-xs rounded-full bg-black text-white/90 tracking-wide">
      {children}
    </span>
  );
}

export default function TicketingLanding() {
  const { days, hours, minutes, seconds, isOver } = useCountdown(CONFIG.dateISO);
  const [qty, setQty] = useState(1);
  const total = qty * CONFIG.basePrice;

  const icsHref = useMemo(() => {
    // Simple ICS (ajouter au calendrier)
    const start = new Date(CONFIG.dateISO);
    const end = new Date(start.getTime() + 4 * 60 * 60 * 1000); // +4h
    const pad = (n) => String(n).padStart(2, "0");
    const fmt = (d) =>
      `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(
        d.getUTCHours()
      )}${pad(d.getUTCMinutes())}00Z`;
    const body = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//ClassBreak//Escape Game//FR",
      "BEGIN:VEVENT",
      `UID:${Date.now()}@classbreak`,
      `DTSTAMP:${fmt(new Date())}`,
      `DTSTART:${fmt(start)}`,
      `DTEND:${fmt(end)}`,
      `SUMMARY:${CONFIG.eventName}`,
      `LOCATION:${CONFIG.location}`,
      `DESCRIPTION:Soirée Escape Game – Billetterie sur ${CONFIG.formLink}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\n");
    return `data:text/calendar;charset=utf8,${encodeURIComponent(body)}`;
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-white to-white text-gray-900">
      {/* HERO */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 opacity-40 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-orange-300 via-rose-200 to-white" />
        <div className="max-w-6xl mx-auto px-6 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Pill>Escape Game • Campus</Pill>
              <Pill>98 places</Pill>
              <Pill>2 étages • 14 équipes</Pill>
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
              {CONFIG.eventName}
            </h1>
            <p className="mt-4 text-lg text-gray-700">
              Un défi collaboratif inspiré de <em>Prison Island</em> : 14 équipes, épreuves de 3 à 5 minutes, 
              progression par niveaux, et un podium final. Communication, logique, coordination.
            </p>
            <div className="mt-6 space-y-2 text-gray-800">
              <div className="flex items-center gap-2">
                <span className="inline-block w-5 h-5">📅</span>
                <span>{formatDateLong(CONFIG.dateISO)}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-block w-5 h-5">📍</span>
                <span>{CONFIG.location}</span>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={CONFIG.formLink}
                target="_blank"
                className="inline-flex items-center justify-center px-5 py-3 rounded-2xl bg-black text-white hover:opacity-90 shadow"
              >
                🎟️ Réserver ma place (8€)
              </a>
              <a
                href={icsHref}
                download="ClassBreak.ics"
                className="inline-flex items-center justify-center px-5 py-3 rounded-2xl bg-white border border-gray-200 hover:bg-gray-50 shadow"
              >
                🗓️ Ajouter au calendrier
              </a>
            </div>
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
              <Stat label="Jours" value={String(days).padStart(2, "0")} />
              <Stat label="Heures" value={String(hours).padStart(2, "0")} />
              <Stat label="Minutes" value={String(minutes).padStart(2, "0")} />
              <Stat label="Secondes" value={String(seconds).padStart(2, "0")} />
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl bg-white shadow-xl border border-gray-100 p-6 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-semibold">Votre billet</h3>
                <p className="text-sm text-gray-600 mt-1">Pré-inscription rapide (si vous n’avez pas encore le lien de billetterie).</p>
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert(
                    "Pré-inscription enregistrée localement. Remplacez ce formulaire par votre lien de billetterie (Google Form/HelloAsso/BilletWeb)."
                  );
                }}
                className="mt-4 grid gap-3"
              >
                <input className="px-4 py-2 rounded-xl border" placeholder="Prénom & Nom" required />
                <input className="px-4 py-2 rounded-xl border" placeholder="Email étudiant" type="email" required />
                <input className="px-4 py-2 rounded-xl border" placeholder="École / Promo" />
                <div className="flex items-center gap-3">
                  <label className="text-sm text-gray-700">Quantité</label>
                  <input
                    type="number"
                    min={1}
                    max={6}
                    value={qty}
                    onChange={(e) => setQty(Number(e.target.value))}
                    className="w-20 px-3 py-2 rounded-xl border"
                  />
                  <div className="ml-auto font-semibold">Total : {total}€</div>
                </div>
                <button className="mt-2 px-4 py-2 rounded-xl bg-black text-white hover:opacity-90">
                  Pré-réserver (démo)
                </button>
                <a
                  href={CONFIG.formLink}
                  target="_blank"
                  className="text-center text-sm underline text-gray-700 hover:text-black"
                >
                  Ou remplir le formulaire officiel
                </a>
              </form>
            </div>
            <p className="text-xs text-gray-500 mt-3">
              Astuce : remplacez cette carte par une intégration <strong>Google Form</strong>, <strong>HelloAsso</strong> ou <strong>BilletWeb</strong>.
            </p>
          </div>
        </div>
      </header>

      {/* HIGHLIGHTS */}
      <section className="max-w-6xl mx-auto px-6 py-12 md:py-16">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: "2 étages, 14 équipes",
              desc: "7 équipes par étage, progression par niveaux, rotation rapide (3–5 min).",
            },
            {
              title: "Collaboration obligatoire",
              desc: "Certaines salles nécessitent de partager des infos entre équipes.",
            },
            {
              title: "Podium & récompenses",
              desc: "Médailles, goodies et photo finale pour les vainqueurs.",
            },
          ].map((c) => (
            <div key={c.title} className="rounded-2xl border bg-white p-6 shadow-sm">
              <h4 className="font-semibold text-lg">{c.title}</h4>
              <p className="text-gray-700 mt-2">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROGRAMME */}
      <section className="max-w-6xl mx-auto px-6 py-6 md:py-10">
        <div className="rounded-3xl border bg-white p-6 shadow-sm">
          <h3 className="text-2xl font-bold">Programme</h3>
          <div className="mt-4 grid sm:grid-cols-4 gap-4 text-sm">
            <div className="p-4 rounded-xl bg-gray-50">
              <div className="font-semibold">18:00</div>
              <div>Accueil & formation des équipes</div>
            </div>
            <div className="p-4 rounded-xl bg-gray-50">
              <div className="font-semibold">18:30</div>
              <div>Brief & début des épreuves</div>
            </div>
            <div className="p-4 rounded-xl bg-gray-50">
              <div className="font-semibold">20:30</div>
              <div>Finale & classement</div>
            </div>
            <div className="p-4 rounded-xl bg-gray-50">
              <div className="font-semibold">21:00</div>
              <div>Remise des prix & cocktail</div>
            </div>
          </div>
        </div>
      </section>

      {/* TARIFS */}
      <section className="max-w-6xl mx-auto px-6 py-6 md:py-10">
        <h3 className="text-2xl font-bold mb-4">Tarifs</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <h4 className="text-lg font-semibold">Billet Standard</h4>
            <p className="text-3xl font-extrabold mt-2">{CONFIG.basePrice}€</p>
            <p className="text-sm text-gray-700 mt-2">Accès à la soirée escape game + participation au classement + remise des prix.</p>
            <a href={CONFIG.formLink} target="_blank" className="inline-block mt-4 px-4 py-2 rounded-xl bg-black text-white">
              Réserver
            </a>
          </div>
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <h4 className="text-lg font-semibold">Option “Complet” (facultatif)</h4>
            <p className="text-3xl font-extrabold mt-2">{CONFIG.premiumPrice}€</p>
            <p className="text-sm text-gray-700 mt-2">Inclut animation musicale + cocktail amélioré + goodies premium.</p>
            <p className="text-xs text-amber-600 mt-2">Activez cette option si validée par le campus et la logistique.</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-6xl mx-auto px-6 py-10 md:py-14">
        <div className="rounded-3xl border bg-white p-6 shadow-sm">
          <h3 className="text-2xl font-bold">FAQ</h3>
          <div className="mt-4 grid md:grid-cols-2 gap-6 text-sm">
            <div>
              <h4 className="font-semibold">Faut-il un téléphone ou un ordinateur ?</h4>
              <p className="text-gray-700 mt-1">Non. Les salles sont équipées d’écrans et d’accessoires. Concentrez-vous sur l’équipe !</p>
            </div>
            <div>
              <h4 className="font-semibold">Comment réserver ?</h4>
              <p className="text-gray-700 mt-1">Cliquez sur “Réserver ma place”. Vous serez redirigé vers le formulaire/billetterie du campus.</p>
            </div>
            <div>
              <h4 className="font-semibold">Capacité & équipes</h4>
              <p className="text-gray-700 mt-1">14 équipes de 7 personnes (98 participants). Vous pouvez venir avec votre équipe constituée, ou être réparti sur place.</p>
            </div>
            <div>
              <h4 className="font-semibold">Remboursement</h4>
              <p className="text-gray-700 mt-1">Selon la politique du campus/BDE. En cas d’annulation, vous serez informé par email.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t">
        <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8 justify-between">
          <div>
            <div className="font-bold">{CONFIG.eventName}</div>
            <div className="text-sm text-gray-600">© {new Date().getFullYear()} Campus René Cassin — Projet étudiant</div>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <a href={`mailto:${CONFIG.contactEmail}`} className="underline">Nous contacter</a>
            <span>•</span>
            <a href={CONFIG.instagram} target="_blank" className="underline">Instagram</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
