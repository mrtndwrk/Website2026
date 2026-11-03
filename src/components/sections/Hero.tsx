import { useLayoutEffect, useRef, useState } from "react";
import { LinkButton } from "@/components/m3/Button";
import { shapes, shapeCycle, type ShapeName } from "@/lib/shapes";
import { playHeroIntro, shouldPlayHeroIntro } from "@/lib/heroIntro";
import portrait480 from "@/assets/img/portrait-480.webp";
import portrait960 from "@/assets/img/portrait-960.webp";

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
  const section = useRef<HTMLElement>(null);

  // Before the first paint, so the intro's starting state is what people see first.
  useLayoutEffect(() => {
    if (!section.current || !shouldPlayHeroIntro()) return;
    return playHeroIntro(section.current);
  }, []);

  const morph = (key: string) => {
    setTouched(true);
    setPieces((ps) => ps.map((p) => (p.key === key ? { ...p, shape: next(p.shape) } : p)));
  };

  return (
    <section ref={section} className="fill-screen flex flex-col justify-center py-8 md:py-10 [@media(orientation:landscape)_and_(max-height:520px)]:py-4" aria-labelledby="hero-title">
      <div className="wrap grid w-full items-center gap-8 md:grid-cols-[1.05fr_.95fr] md:gap-10 [@media(orientation:landscape)_and_(max-height:520px)]:grid-cols-[1fr_auto]">
        <div>
          <h1 id="hero-title" className="mb-6 text-[clamp(44px,6.4vw,88px)] font-medium leading-[1.02] tracking-[-0.035em]">
            {/* Screen readers get the plain sentence; the split copy below exists for the intro animation. */}
            <span className="sr-only">Complex tools. Made clear.</span>
            <span aria-hidden="true">
              <span className="block">
                {["Complex", "tools."].map((word, w) => (
                  <span key={word}>
                    {w > 0 && " "}
                    <span className="inline-block whitespace-nowrap">
                      {[...word].map((ch, i) => (
                        <span key={i} data-intro="char" className="inline-block">
                          {ch}
                        </span>
                      ))}
                    </span>
                  </span>
                ))}
              </span>
              <span className="relative block w-fit">
                <span data-intro="clear-word" className="inline-block">
                  Made
                </span>{" "}
                <span data-intro="clear-word" className="inline-block">
                  clear.
                </span>
                <svg
                  data-intro="wave"
                  viewBox="0 0 300 14"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-x-0 -bottom-[0.12em] h-3.5 w-full overflow-visible text-primary opacity-0"
                >
                  <path fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>
              </span>
            </span>
          </h1>
          <p data-intro="lead" className="mb-8 max-w-[34em] text-[clamp(18px,1.6vw,22px)] leading-normal text-on-surface-variant">
            I'm Martin, a UX/UI designer in Austria. I craft digital experiences that are beautiful, intuitive, and drive
            measurable results.
          </p>
          <div data-intro="actions" className="flex flex-wrap gap-3">
            <LinkButton href="#work" size="lg" icon="arrow_downward">
              See my work
            </LinkButton>
            <LinkButton href="#contact" size="lg" variant="tonal">
              Get in touch
            </LinkButton>
          </div>
        </div>

        <div className="relative order-first aspect-square w-[min(100%,420px,max(140px,calc(100svh-550px)))] justify-self-center md:order-none [@media(orientation:landscape)_and_(max-height:520px)]:order-none [@media(orientation:landscape)_and_(max-height:520px)]:w-[calc(100svh-150px)] md:w-full md:max-w-[min(560px,calc(100svh-180px))] md:justify-self-end">
          {pieces.map((p) => (
            <button
              key={p.key}
              type="button"
              aria-label="Change this shape"
              onClick={() => morph(p.key)}
              data-intro="piece"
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
            data-intro="portrait"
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
            <span data-intro="hint" className="pointer-events-none absolute left-[6%] top-[2%] rounded-2xl bg-inverse-surface px-3 py-1.5 text-[13px] text-inverse-on-surface">
              Tap the shapes
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
