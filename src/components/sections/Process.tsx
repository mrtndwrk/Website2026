import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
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

export function Process() {
  const rail = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const [cardShapes, setCardShapes] = useState(restingShapes);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const justDragged = useRef(false);
  const count = processSteps.length;

  const cards = () => Array.from(rail.current?.children ?? []) as HTMLElement[];

  // The focus point travels from the first card's start (scrolled to the left)
  // to the last card's start (scrolled to the right), so every card can become
  // the active one even when the last few can't reach the left edge.
  const metrics = () => {
    const el = rail.current!;
    const pad = parseFloat(getComputedStyle(el).scrollPaddingLeft || "0");
    const first = cards()[0];
    const max = el.scrollWidth - el.clientWidth;
    const room = el.clientWidth - 2 * pad - (first?.offsetWidth ?? 0);
    return { el, pad, max, k: max > 0 ? Math.max(0, room) / max : 0 };
  };

  const goTo = useCallback(
    (i: number) => {
      const target = cards()[Math.max(0, Math.min(count - 1, i))];
      if (!rail.current || !target) return;
      const { el, pad, max, k } = metrics();
      // The rail is `relative`, so offsetLeft is measured from its own content edge.
      const left = Math.max(0, Math.min(max, (target.offsetLeft - pad) / (1 + k)));
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
    },
    [count],
  );

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const onScroll = () => {
      const { pad, k } = metrics();
      const focus = el.scrollLeft + pad + el.scrollLeft * k;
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
    onScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [count]);

  // The card that comes into focus morphs its shape.
  useEffect(() => {
    setCardShapes((prev) => prev.map((s, i) => (i === active ? nextShape(restingShapes[i]) : restingShapes[i])));
  }, [active]);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(active + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(active - 1);
    }
  };

  // Mouse drag to scroll. Touch and trackpads already scroll natively.
  const onPointerDown = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || !rail.current) return;
    drag.current = { x: e.clientX, left: rail.current.scrollLeft, moved: false };
    rail.current.style.scrollSnapType = "none";
  };
  const onPointerMove = (e: PointerEvent) => {
    if (!drag.current || !rail.current) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 4) drag.current.moved = true;
    rail.current.scrollLeft = drag.current.left - dx;
  };
  const endDrag = () => {
    if (!drag.current || !rail.current) return;
    const moved = drag.current.moved;
    justDragged.current = moved;
    drag.current = null;
    rail.current.style.scrollSnapType = "";
    if (moved) goTo(active);
  };

  return (
    <section id="process" aria-labelledby="process-title" className="overflow-hidden bg-surface-low py-18">
      <div className="wrap">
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

      <ol
        ref={rail}
        id="process-rail"
        tabIndex={0}
        aria-roledescription="carousel"
        aria-label="Process steps. Use the arrow keys to move between steps."
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        className="relative m-0 flex list-none max-sm:snap-x max-sm:snap-mandatory gap-3 overflow-x-auto p-0 pb-2 [scrollbar-width:none] focus-visible:outline-offset-[-3px] [&::-webkit-scrollbar]:hidden"
        style={{
          paddingLeft: "max(24px, calc((100vw - 1280px) / 2 + 24px), env(safe-area-inset-left, 0px))",
          paddingRight: "max(24px, calc((100vw - 1280px) / 2 + 24px), env(safe-area-inset-right, 0px))",
          scrollPaddingLeft: "max(24px, calc((100vw - 1280px) / 2 + 24px), env(safe-area-inset-left, 0px))",
        }}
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
                if (justDragged.current) {
                  justDragged.current = false;
                  return;
                }
                if (!isActive) goTo(i);
              }}
              className={`flex h-[440px] w-[min(78vw,400px)] shrink-0 max-sm:snap-start flex-col justify-between rounded-[28px] p-7 transition-[border-radius,transform] duration-500 ease-spring select-none ${tones[i].card} ${
                isActive ? "rounded-[44px]" : "cursor-pointer md:scale-[.97]"
              }`}
            >
              <span className="text-sm font-medium opacity-80">
                Step {i + 1} of {count}
              </span>
              <span
                className={`m3-shape grid aspect-square place-items-center self-center bg-surface ${tones[i].accent} ${isActive ? "w-44" : "w-36"}`}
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

      <div className="wrap mt-6 flex items-center justify-center gap-2" role="group" aria-label="Choose a step">
        {processSteps.map((step, i) => (
          <button
            key={step.title}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Go to step ${i + 1}: ${step.title}`}
            aria-current={i === active ? "step" : undefined}
            className="grid h-6 place-items-center px-0.5"
          >
            <span
              className={`block h-2 rounded-full transition-all duration-400 ease-spring ${i === active ? "w-8 bg-primary" : "w-2 bg-outline"}`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
