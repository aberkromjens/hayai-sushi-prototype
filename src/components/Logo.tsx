import Image from "next/image";
import darkLogo from "../../public/brand/logo-dark.png";
import lightLogo from "../../public/brand/logo-light.png";

/**
 * Origineel Hayai Sushi-logo (aangeleverde bestanden, alleen witruimte bijgesneden).
 * - "dark": witte variant — alleen op Nori zwart (#231F20), de achtergrond van het bestand.
 * - "light": zwarte variant — op lichte vlakken; mix-blend-multiply laat het witte vlak wegvallen.
 * Het logo wordt nooit vervormd, hergekleurd of van lettertype veranderd.
 */
export function Logo({ variant, className = "", priority = false }: { variant: "dark" | "light"; className?: string; priority?: boolean }) {
  const src = variant === "dark" ? darkLogo : lightLogo;
  return (
    <Image
      src={src}
      alt="Hayai Sushi"
      priority={priority}
      sizes="160px"
      className={`h-auto w-auto object-contain ${variant === "light" ? "mix-blend-multiply" : ""} ${className}`}
    />
  );
}
