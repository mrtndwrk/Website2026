import { useState } from "react";
import { Icon } from "./Icon";
import { chooseSeed, previewTones, seedFromImage, seedPresets } from "@/lib/dynamicTheme";
import { useSeed } from "@/lib/seed";
import portrait480 from "@/assets/img/portrait-480.webp";

const DEFAULT_TONES: [string, string, string] = ["#0b57d0", "#c2e7ff", "#c4eed0"];

function Swatch({ tones, selected }: { tones: [string, string, string]; selected: boolean }) {
  return (
    <span
      className={`relative grid size-11 place-items-center overflow-hidden rounded-full transition-[border-radius] duration-300 ease-spring ${
        selected ? "rounded-[14px] ring-2 ring-on-surface ring-offset-2 ring-offset-surface-container" : ""
      }`}
      aria-hidden="true"
    >
      <span className="absolute inset-x-0 top-0 h-1/2" style={{ background: tones[0] }} />
      <span className="absolute bottom-0 left-0 h-1/2 w-1/2" style={{ background: tones[1] }} />
      <span className="absolute bottom-0 right-0 h-1/2 w-1/2" style={{ background: tones[2] }} />
      {selected && (
        <span className="relative grid size-6 place-items-center rounded-full bg-surface text-on-surface">
          <Icon name="check" size={16} />
        </span>
      )}
    </span>
  );
}

/** Seed color presets, a color taken from the portrait, and a custom color. */
export default function ColorChooser() {
  const seed = useSeed();
  const setSeed = chooseSeed;
  const [photoSeed, setPhotoSeed] = useState<string | null>(null);
  const isPreset = seedPresets.some((p) => p.hex === seed);
  const isPhoto = !!seed && seed === photoSeed;
  const isCustom = !!seed && !isPreset && !isPhoto;

  const usePhoto = async () => {
    const hex = photoSeed ?? (await seedFromImage(portrait480));
    setPhotoSeed(hex);
    setSeed(hex);
  };

  return (
    <div role="radiogroup" aria-label="Site color" className="flex flex-wrap gap-2.5">
      {seedPresets.map((p) => {
        const selected = seed === p.hex;
        return (
          <button
            key={p.name}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={p.hex ? p.name : `${p.name} (default)`}
            title={p.name}
            onClick={() => setSeed(p.hex)}
            className="rounded-full"
          >
            <Swatch tones={p.hex ? previewTones(p.hex) : DEFAULT_TONES} selected={selected} />
          </button>
        );
      })}
      <button type="button" role="radio" aria-checked={isPhoto} aria-label="Colors from my photo" title="From my photo" onClick={usePhoto} className="rounded-full">
        <span
          className={`relative block size-11 overflow-hidden rounded-full transition-[border-radius] duration-300 ease-spring ${
            isPhoto ? "rounded-[14px] ring-2 ring-on-surface ring-offset-2 ring-offset-surface-container" : ""
          }`}
          aria-hidden="true"
        >
          <img src={portrait480} alt="" className="h-full w-full object-cover object-[center_15%]" />
          {isPhoto && (
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid size-6 place-items-center rounded-full bg-surface text-on-surface">
                <Icon name="check" size={16} />
              </span>
            </span>
          )}
        </span>
      </button>
      <label
        title="Pick any color"
        className={`relative grid size-11 cursor-pointer place-items-center rounded-full bg-surface text-on-surface-variant shadow-[inset_0_0_0_1px_var(--md-outline)] transition-[border-radius] duration-300 ease-spring focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-primary ${
          isCustom ? "rounded-[14px] ring-2 ring-on-surface ring-offset-2 ring-offset-surface-container" : ""
        }`}
        style={isCustom && seed ? { background: seed, color: "#fff" } : undefined}
      >
        <Icon name="palette" size={20} />
        <span className="sr-only">Pick any color</span>
        <input
          type="color"
          value={seed ?? "#0b57d0"}
          onChange={(e) => setSeed(e.target.value)}
          className="absolute inset-0 cursor-pointer opacity-0"
        />
      </label>
    </div>
  );
}
