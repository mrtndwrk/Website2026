import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { Icon } from "@/components/m3/Icon";
import { shapes, shapeCycle, type ShapeName } from "@/lib/shapes";
import { SectionHeader } from "./SectionHeader";
import { processSteps } from "@/content/site";

const tones = [
  { card: "bg-primary-container text-on-primary-container", accent: "text-primary" },
  { card: "bg-secondary-container text-on-secondary-container", accent: "text-primary" },
  { card: "bg-tertiary-container text-on-tertiary-container", accent: "text-tertiary" },
  { card: "bg-pink-container text-on-pink-container", accent: "text-on-pink-container" },
  { card: "bg-amber-container text-on-amber-container", accent: "text-on-amber-container" },
];
const restingShapes: ShapeName[] = ["cookie9", "clover", "sunny", "cookie6", "squircle"];

function nextShape(s: ShapeName): ShapeName {
  return shapeCycle[(shapeCycle.indexOf(s) + 2) % shapeCycle.length];
}

/** Below this viewport height the section isn't pinned; the row scrolls sideways on its own. */
const MIN_PINNED_HEIGHT = 600;

interface Layout {
  pinned: boolean;
  /** Left edge of the page content, so the first card lines up with the heading. */
  pad: number;
  /** How far the row can move sideways. */
  max: number;
  /** Height of the app bar the pinned area sits under. */
  top: number;
  /** Viewport height, used for the pinned area and the section height. */
  vh: number;
}

/**
 * The process steps as a carousel. While the section is pinned, vertical page
 * scrolling moves the row sideways; once the last step is reached the page
 * carries on. Buttons, dots and arrow keys scroll the page to a step.
 */
export function Process() {
  const section = useRef<HTMLElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const [layout, setLayout] = useState<Layout>({ pinned: true, pad: 24, max: 0, top: 72, vh: 800 });
  const [active, setActive] = useState(0);
  const [cardShapes, setCardShapes] = useState(restingShapes);
  const count = processSteps.length;

  const cards = () => Array.from(track.current?.children ?? []) as HTMLElement[];

  // The focus point travels from the first card's start (at the beginning) to
  // the last card's start (at the end), so every card can become the active one
  // even though the last few never reach the left edge.
  const focusFactor = (l: Layout) => {
    const cardW = cards()[0]?.offsetWidth ?? 0;
    const width = viewport.current?.clientWidth ?? 0;
    return l.max > 0 ? Math.max(0, width - 2 * l.pad - cardW) / l.max : 0;
  };

  const measure = useCallback(() => {
    const vh = window.innerHeight;
    const pinned = vh >= MIN_PINNED_HEIGHT;
    const header = document.querySelector("header");
    const top = header ? header.getBoundingClientRect().height : 72;
    const w = wrap.current;
    const pad = w ? w.getBoundingClientRect().left + parseFloat(getComputedStyle(w).paddingLeft) : 24;
    const t = track.current;
    const v = viewport.current;
    const max = t && v ? Math.max(0, t.scrollWidth - v.clientWidth) : 0;
    setLayout((prev) =>
      prev.pinned === pinned && prev.pad === pad && prev.max === max && prev.top === top && prev.vh === vh
        ? prev
        : { pinned, pad, max, top, vh },
    );
  }, []);

  useLayoutEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (viewport.current) ro.observe(viewport.current);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  /** Current sideways position of the row, in px. */
  const currentX = useCallback(() => {
    if (!layout.pinned) return viewport.current?.scrollLeft ?? 0;
    const rect = section.current?.getBoundingClientRect();
    if (!rect || layout.max <= 0) return 0;
    return Math.max(0, Math.min(layout.max, layout.top - rect.top));
  }, [layout]);

  // Follow the page scroll (pinned) or the row's own scroll (not pinned).
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const x = currentX();
      if (layout.pinned && track.current) track.current.style.transform = `translate3d(${-x}px,0,0)`;
      const focus = x + layout.pad + x * focusFactor(layout);
      let best = 0;
      let bestDist = Infinity;
      cards().forEach((c, i) => {
        const d = Math.abs(c.offsetLeft - focus);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      setActive(best);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    const source: Window | HTMLElement | null = layout.pinned ? window : viewport.current;
    source?.addEventListener("scroll", onScroll, { passive: true });
    if (!layout.pinned && track.current) track.current.style.transform = "";
    return () => {
      source?.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [layout, currentX]);

  // The card that comes into focus morphs its shape.
  useEffect(() => {
    setCardShapes(restingShapes.map((s, i) => (i === active ? nextShape(s) : s)));
  }, [active]);

  const goTo = (i: number) => {
    const target = cards()[Math.max(0, Math.min(count - 1, i))];
    if (!target) return;
    const k = focusFactor(layout);
    // The track is `relative`, so offsetLeft is measured from its own edge.
    const x = Math.max(0, Math.min(layout.max, (target.offsetLeft - layout.pad) / (1 + k)));
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    if (layout.pinned && section.current) {
      const sectionTop = section.current.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: sectionTop - layout.top + x + 1, behavior });
    } else {
      viewport.current?.scrollTo({ left: x, behavior });
    }
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(active + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(active - 1);
    }
  };

  const pinnedHeight = layout.vh - layout.top;

  return (
    <section
      ref={section}
      id="process"
      aria-labelledby="process-title"
      className="relative bg-surface-low"
      style={layout.pinned ? { height: pinnedHeight + layout.max } : undefined}
    >
      <div
        className={layout.pinned ? "sticky flex flex-col justify-center overflow-hidden py-8" : "py-18"}
        style={layout.pinned ? { top: layout.top, height: pinnedHeight } : undefined}
      >
        <div ref={wrap} className="wrap w-full">
          <SectionHeader id="process-title" title="How I simplify complexity" subtitle="A systematic approach to solving complex design challenges.">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => goTo(active - 1)}
                disabled={active === 0}
                aria-label="Previous step"
                aria-controls="process-rail"
                className="state press-morph inline-grid size-12 place-items-center rounded-3xl text-on-surface shadow-[inset_0_0_0_1px_var(--md-outline)] disabled:cursor-default disabled:opacity-40"
              >
                <Icon name="chevron_left" />
              </button>
              <button
                type="button"
                onClick={() => goTo(active + 1)}
                disabled={active === count - 1}
                aria-label="Next step"
                aria-controls="process-rail"
                className="state press-morph inline-grid size-12 place-items-center rounded-3xl bg-primary text-on-primary disabled:cursor-default disabled:opacity-40"
              >
                <Icon name="chevron_right" />
              </button>
            </div>
          </SectionHeader>
        </div>

        <div
          ref={viewport}
          id="process-rail"
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Process steps. Use the arrow keys to move between steps."
          onKeyDown={onKeyDown}
          className={`focus-visible:outline-offset-[-3px] ${
            layout.pinned ? "overflow-hidden" : "overflow-x-auto pb-2 [scrollbar-width:none] max-sm:snap-x max-sm:snap-mandatory [&::-webkit-scrollbar]:hidden"
          }`}
          style={layout.pinned ? undefined : { scrollPaddingLeft: layout.pad }}
        >
          <ol
            ref={track}
            className="relative m-0 flex w-max list-none gap-3 p-0 will-change-transform"
            style={{ paddingLeft: layout.pad, paddingRight: layout.pad }}
          >
            {processSteps.map((step, i) => {
              const isActive = i === active;
              return (
                <li
                  key={step.title}
                  aria-roledescription="slide"
                  aria-label={`Step ${i + 1} of ${count}: ${step.title}`}
                  aria-current={isActive ? "step" : undefined}
                  onClick={() => {
                    if (!isActive) goTo(i);
                  }}
                  className={`flex h-[clamp(260px,calc(100svh-390px),440px)] w-[min(78vw,400px)] shrink-0 flex-col justify-between rounded-[28px] p-7 transition-[border-radius,transform,scale] duration-500 ease-spring select-none max-sm:snap-start ${tones[i].card} ${
                    isActive ? "rounded-[44px]" : "cursor-pointer md:scale-[.97]"
                  }`}
                >
                  <span className="text-sm font-medium opacity-80">
                    Step {i + 1} of {count}
                  </span>
                  <span
                    className={`m3-shape grid aspect-square max-h-[45%] place-items-center self-center bg-surface ${tones[i].accent} ${isActive ? "w-44" : "w-36"}`}
                    style={{ clipPath: shapes[cardShapes[i]], transition: "clip-path .7s var(--ease-spring), width .5s var(--ease-spring)" }}
                  >
                    <Icon name={step.icon} size={56} />
                  </span>
                  <span>
                    <span className="block text-[32px] font-medium leading-tight tracking-[-0.02em]">{step.title}</span>
                    <span className="mt-1.5 block text-[17px] opacity-85">{step.description}</span>
                  </span>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="wrap mt-6 flex w-full items-center justify-center gap-2" role="group" aria-label="Choose a step">
          {processSteps.map((step, i) => (
            <button
              key={step.title}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to step ${i + 1}: ${step.title}`}
              aria-current={i === active ? "step" : undefined}
              className="grid h-6 place-items-center px-0.5"
            >
              <span className={`block h-2 rounded-full transition-all duration-400 ease-spring ${i === active ? "w-8 bg-primary" : "w-2 bg-outline"}`} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
