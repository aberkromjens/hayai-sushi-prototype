import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-x pb-24 pt-36">
      <p className="eyebrow text-knop">404</p>
      <h1 className="mt-4 text-[clamp(3rem,8vw,6rem)]">Deze roll bestaat niet.</h1>
      <p className="mt-4 text-lg text-grijs">De pagina is niet gevonden. Misschien vind je wat je zoekt in het menu.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/menu" className="btn btn-primary">Naar het menu</Link>
        <Link href="/" className="btn btn-ghost">Home</Link>
      </div>
    </div>
  );
}
