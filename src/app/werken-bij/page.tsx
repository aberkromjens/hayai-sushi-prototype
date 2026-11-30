import type { Metadata } from "next";
import { InfoPage } from "@/components/InfoPage";

export const metadata: Metadata = {
  title: "Werken bij Hayai Sushi",
  description: "Bijbaan als bezorger of aan de slag als sushichef bij Hayai Sushi. Flexibele werktijden, te combineren met je studie.",
  alternates: { canonical: "/werken-bij" },
};

export default function JobsPage() {
  return (
    <InfoPage
      eyebrow="Werken bij Hayai"
      title="Werk aan je toekomst."
      intro={<p>Hayai Sushi zoekt bezorgers en sushichefs. Met ervaring krijg je snel veel vrijheid; zonder ervaring leer je het vak bij Hayai.</p>}
      source={{ href: "https://www.hayaisushi.nl/jobs", label: "hayaisushi.nl/jobs", checkedAt: "30 november 2026" }}
    >
      <h2>Wat Hayai biedt</h2>
      <ul>
        <li>Een leuke en gezellige werksfeer, binnen een hecht en gemotiveerd team</li>
        <li>Marktconform salaris, met doorgroeimogelijkheden in salaris</li>
        <li>Flexibele werktijden — te combineren met je studie</li>
        <li>Doorgroeien naar leidinggevende, en zelfs de kans om een eigen Hayai Sushi binnen de franchise te openen</li>
      </ul>

      <div className="not-prose mt-10 grid gap-6 md:grid-cols-2">
        <article className="rounded-[12px] bg-white p-6">
          <p className="eyebrow text-knop">Alle vestigingen · part time</p>
          <h3 className="mt-2 text-3xl">Scooter- / e-bikebezorger</h3>
          <p className="mt-2 font-extrabold">€ 6–12 per uur</p>
          <p className="mt-4 text-sm font-semibold">Jij bent</p>
          <ul className="mt-1 list-disc pl-5 text-sm text-grijs">
            <li>Klantvriendelijk</li><li>Snel en stressbestendig</li><li>Verantwoordelijk voor bestellingen en je vervoersmiddel</li><li>Beschikbaar in de avonden en weekenden</li>
          </ul>
          <p className="mt-4 text-sm font-semibold">Jouw taken</p>
          <ul className="mt-1 list-disc pl-5 text-sm text-grijs">
            <li>Klaarzetten van de bestellingen</li><li>Planning van bezorgroutes</li><li>Bestellingen volledig en binnen korte tijd bezorgen</li><li>Aanvullen van voorraad</li>
          </ul>
        </article>
        <article className="rounded-[12px] bg-white p-6">
          <p className="eyebrow text-knop">Alle vestigingen</p>
          <h3 className="mt-2 text-3xl">Sushichef</h3>
          <p className="mt-4 text-sm font-semibold">Jij bent</p>
          <ul className="mt-1 list-disc pl-5 text-sm text-grijs">
            <li>Multitasker en teamplayer</li><li>Snel en stressbestendig</li><li>Verantwoordelijk voor de mise-en-place</li><li>Beschikbaar in de avonden, weekenden en feestdagen</li>
          </ul>
          <p className="mt-4 text-sm font-semibold">Jouw taken</p>
          <ul className="mt-1 list-disc pl-5 text-sm text-grijs"><li>Het bereiden van sushi en Japanse gerechten</li></ul>
          <p className="mt-4 text-xs text-grijs">Overige details en salaris voor deze functie: zie de vacature op hayaisushi.nl/jobs.</p>
        </article>
      </div>

      <h2>Reageren</h2>
      <p>Mail naar <a href="mailto:jobs@hayaisushi.nl">jobs@hayaisushi.nl</a>, reageer via WhatsApp (zie de vacature op hayaisushi.nl) of loop gewoon even binnen bij een vestiging.</p>
    </InfoPage>
  );
}
