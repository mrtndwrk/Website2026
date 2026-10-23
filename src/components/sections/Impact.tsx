import { WavyProgress } from "@/components/m3/WavyProgress";
import { useCountUp } from "@/lib/useCountUp";

const numberClass = "text-[clamp(56px,6vw,80px)] font-semibold leading-none tracking-[-0.04em] tabular-nums";

/** A counting number that screen readers announce once, as its final value. */
function Count({ value, final }: { value: number; final: string }) {
  const rounded = Math.round(value);
  const shown = `${rounded < 0 ? "−" : ""}${Math.abs(rounded)}`;
  return (
    <span className={numberClass}>
      <span aria-hidden="true">{final.replace(/^[−-]?\d+/, shown)}</span>
      <span className="sr-only">{final}</span>
    </span>
  );
}

export function Impact() {
  const [ticketsRef, tickets] = useCountUp<HTMLDivElement>(-80);
  const [onboardingRef, onboarding] = useCountUp<HTMLDivElement>(95);
  const [rolesRef, roles] = useCountUp<HTMLDivElement>(4, { duration: 1200 });

  return (
    <section aria-label="Impact" className="pb-18 pt-4">
      <div className="wrap grid gap-4 md:grid-cols-3">
        <div ref={ticketsRef} className="flex flex-col gap-2.5 rounded-[48px_28px_28px_28px] bg-primary-container p-7 text-on-primary-container md:min-h-62">
          <Count value={tickets} final="−80%" />
          <p className="m-0 text-[17px]">fewer customer support tickets after I identified pain points and optimized the UX.</p>
          <small className="mt-auto text-sm opacity-80">CAD+T GmbH</small>
        </div>
        <div ref={onboardingRef} className="flex flex-col gap-2.5 rounded-[28px] bg-tertiary-container p-7 text-on-tertiary-container md:min-h-62">
          <Count value={onboarding} final="95%" />
          <WavyProgress value={95} fill={onboarding} label="95 percent" />
          <p className="m-0 text-[17px]">of users configure products in the web configurator without prior onboarding.</p>
          <small className="mt-auto text-sm opacity-80">CAD+T GmbH</small>
        </div>
        <div ref={rolesRef} className="flex flex-col gap-2.5 rounded-[28px_28px_48px_28px] bg-surface-high p-7 md:min-h-62">
          <Count value={roles} final="4" />
          <p className="m-0 text-[17px]">roles in B2B software, from customer support to frontend development to product design.</p>
          <small className="mt-auto text-sm opacity-80">Since 2022</small>
        </div>
      </div>
    </section>
  );
}
