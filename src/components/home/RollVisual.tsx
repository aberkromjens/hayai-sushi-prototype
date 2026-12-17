import Image from "next/image";
import type { RollAssets, SplitMode } from "@/lib/rolls";

/**
 * Productvisual voor The Art of the Roll.
 * Structuur (gebruikt door de GSAP-tijdlijn via data-attributen):
 *   [data-rv]        perspectief-container
 *   [data-rv-tilt]   3D-kanteling (camerahoek)
 *   [data-slice]     segmenten voor de exploded view (clip-path) — of echte ingrediëntlagen
 *   [data-rv-rotor]  draaiende foto binnen elk segment (alle rotors draaien synchroon → één beeld)
 *   [data-rv-seq]    optioneel canvas voor een fotorealistische rotatiereeks
 *
 * Zonder extra assets gebruikt dit de officiële productfoto van hayaisushi.nl.
 */
const CLIPS: Record<SplitMode, string[]> = {
  y: [0, 20, 40, 60, 80].map((t) => `inset(${t}% 0 ${80 - t}% 0)`),
  x: [0, 20, 40, 60, 80].map((l) => `inset(0 ${80 - l}% 0 ${l}%)`),
  grid: ["inset(0 50% 50% 0)", "inset(0 0 50% 50%)", "inset(50% 50% 0 0)", "inset(50% 0 0 50%)"],
};

export function RollVisual({
  src,
  alt,
  split,
  framed,
  assets,
  priority = false,
  sizes = "(min-width: 900px) 60vw, 92vw",
}: {
  src: string;
  alt: string;
  split: SplitMode;
  framed: boolean;
  assets?: RollAssets;
  priority?: boolean;
  sizes?: string;
}) {
  const photo = assets?.cutout ?? src;
  const cut = Boolean(assets?.cutout);

  const rotorClass = cut ? "" : framed ? "overflow-hidden rounded-full bg-inkt" : "stage-mask-low";

  return (
    <div data-rv data-split={split} className="relative aspect-square w-full [perspective:1600px]" role="img" aria-label={alt}>
      <div data-rv-tilt className="absolute inset-0 [transform-style:preserve-3d]">
        {assets?.layers?.length
          ? assets.layers.map((l, i) => (
              <div key={l.src} data-slice data-i={i} className="absolute inset-0">
                <Image src={l.src} alt="" fill sizes={sizes} className="object-contain" aria-hidden />
              </div>
            ))
          : CLIPS[split].map((clip, i) => (
              <div key={clip} data-slice data-i={i} className="absolute inset-0 will-change-transform" style={{ clipPath: clip }}>
                <div data-rv-rotor className={`absolute inset-[4%] will-change-transform ${rotorClass}`}>
                  <Image
                    src={photo}
                    alt=""
                    aria-hidden
                    fill
                    priority={priority && i === 0}
                    sizes={sizes}
                    className={cut ? "object-contain" : framed ? "scale-[1.35] object-cover object-[50%_66%]" : "scale-[1.4] object-cover object-[50%_68%]"}
                  />
                </div>
              </div>
            ))}
        {assets?.sequence && (
          <canvas
            data-rv-seq
            data-pattern={assets.sequence.pattern}
            data-frames={assets.sequence.frames}
            className="pointer-events-none absolute inset-0 h-full w-full opacity-0"
            aria-hidden
          />
        )}
      </div>
    </div>
  );
}
