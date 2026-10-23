import { useState } from "react";
import { Icon, type IconName } from "@/components/m3/Icon";
import { LinkButton } from "@/components/m3/Button";
import { shapes, shapeCycle, type ShapeName } from "@/lib/shapes";
import portrait480 from "@/assets/img/portrait-480.webp";
import portrait960 from "@/assets/img/portrait-960.webp";

const focus: { icon: IconName; label: string }[] = [
  { icon: "devices", label: "Product design" },
  { icon: "cloud", label: "B2B SaaS" },
  { icon: "account_balance", label: "Fintech" },
  { icon: "widgets", label: "Design systems" },
  { icon: "accessibility_new", label: "Accessibility" },
];

type Piece = { key: string; shape: ShapeName; className: string };

const initial: Piece[] = [
  { key: "a", shape: "clover", className: "right-0 top-0 w-[30%] bg-tertiary-container [animation:turn_80s_linear_infinite]" },
  { key: "b", shape: "sunny", className: "bottom-[4%] left-0 w-[24%] bg-pink-container [animation:turn_70s_linear_infinite_reverse]" },
  { key: "c", shape: "squircle", className: "bottom-0 right-[8%] w-[18%] bg-amber-container [animation:turn_90s_linear_infinite]" },
];

function next(shape: ShapeName): ShapeName {
  return shapeCycle[(shapeCycle.indexOf(shape) + 1) % shapeCycle.length];
}

export function Hero() {
  const [portraitShape, setPortraitShape] = useState<ShapeName>("cookie9");
  const [pieces, setPieces] = useState(initial);
  const [touched, setTouched] = useState(false);

  const morph = (key: string) => {
    setTouched(true);
    setPieces((ps) => ps.map((p) => (p.key === key ? { ...p, shape: next(p.shape) } : p)));
  };

  return (
    <section className="pb-18 pt-10" aria-labelledby="hero-title">
      <div className="wrap grid items-center gap-10 md:grid-cols-[1.05fr_.95fr]">
        <div>
          <h1 id="hero-title" className="mb-6 text-[clamp(44px,6.4vw,88px)] font-medium leading-[1.02] tracking-[-0.035em]">
            Complex tools. Made clear.
          </h1>
          <p className="mb-7 max-w-[34em] text-[clamp(18px,1.6vw,22px)] leading-normal text-on-surface-variant">
            I'm Martin, a UX/UI designer in Austria. I design complex B2B software, with experience in fintech and B2B
            SaaS.
          </p>
          <ul className="mb-8 flex flex-wrap gap-2" aria-label="Focus areas">
            {focus.map((f) => (
              <li
                key={f.label}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg pl-2.5 pr-3.5 text-sm font-medium text-on-surface-variant shadow-[inset_0_0_0_1px_var(--md-outline-variant)]"
              >
                <Icon name={f.icon} size={18} className="text-primary" />
                {f.label}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3">
            <LinkButton href="#work" size="lg" icon="arrow_downward">
              See my work
            </LinkButton>
            <LinkButton href="#contact" size="lg" variant="tonal">
              Get in touch
            </LinkButton>
          </div>
        </div>

        <div className="relative order-first aspect-square w-full max-w-[420px] justify-self-center md:order-none md:max-w-[560px] md:justify-self-end">
          {pieces.map((p) => (
            <button
              key={p.key}
              type="button"
              aria-label="Change this shape"
              onClick={() => morph(p.key)}
              className={`m3-shape absolute aspect-square cursor-pointer border-0 p-0 ${p.className}`}
              style={{ clipPath: shapes[p.shape] }}
            />
          ))}
          <button
            type="button"
            aria-label="Change the portrait shape"
            onClick={() => {
              setTouched(true);
              setPortraitShape(next(portraitShape));
            }}
            className="m3-shape absolute inset-[8%_10%_6%_6%] cursor-pointer overflow-hidden border-0 bg-primary-container p-0"
            style={{ clipPath: shapes[portraitShape] }}
          >
            <img
              src={portrait480}
              srcSet={`${portrait480} 480w, ${portrait960} 960w`}
              sizes="(min-width: 900px) 440px, 80vw"
              alt="Portrait of Martin Dworak"
              width={480}
              height={606}
              className="block h-full w-full translate-y-[4%] scale-[1.04] object-cover object-[center_18%]"
            />
          </button>
          {!touched && (
            <span className="pointer-events-none absolute left-[6%] top-[2%] rounded-2xl bg-inverse-surface px-3 py-1.5 text-[13px] text-inverse-on-surface">
              Tap the shapes
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
