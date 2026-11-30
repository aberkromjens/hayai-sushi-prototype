import { ArrowUpRight } from "lucide-react";

export function InfoPage({
  eyebrow,
  title,
  intro,
  source,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  source?: { href: string; label: string; checkedAt?: string };
  children: React.ReactNode;
}) {
  return (
    <div className="container-x pb-24 pt-28 lg:pt-32">
      <p className="eyebrow text-knop">{eyebrow}</p>
      <h1 className="mt-4 max-w-5xl text-[clamp(2.8rem,7vw,5.8rem)]">{title}</h1>
      {intro && <div className="mt-5 max-w-2xl text-lg text-grijs">{intro}</div>}
      <div className="prose-hayai mt-12">{children}</div>
      {source && (
        <p className="mt-16 border-t border-nori/15 pt-5 text-sm text-grijs">
          Bron:{" "}
          <a href={source.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-nori underline underline-offset-4">
            {source.label} <ArrowUpRight size={14} aria-hidden />
          </a>
          {source.checkedAt ? ` — gecontroleerd op ${source.checkedAt}.` : ""}
        </p>
      )}
    </div>
  );
}
