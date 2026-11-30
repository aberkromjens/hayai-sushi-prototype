import { InfoPage } from "./InfoPage";

/** Juridische pagina's: korte samenvatting + verwijzing naar de officiële, bindende tekst. */
export function LegalPage({ title, href, points, updated }: { title: string; href: string; points: string[]; updated?: string }) {
  return (
    <InfoPage
      eyebrow="Juridisch"
      title={title}
      intro={
        <p>
          Hieronder een korte samenvatting. <strong>Alleen de officiële tekst op hayaisushi.nl is bindend</strong>; dit prototype neemt de volledige juridische tekst bewust niet over.
          {updated ? ` Officiële versie: ${updated}.` : ""}
        </p>
      }
      source={{ href, label: href.replace("https://www.", ""), checkedAt: "30 november 2026" }}
    >
      <ul>
        {points.map((p) => <li key={p}>{p}</li>)}
      </ul>
      <p><a href={href} target="_blank" rel="noopener noreferrer">Lees de volledige officiële tekst</a></p>
    </InfoPage>
  );
}
