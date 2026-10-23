import { WavyProgress } from "@/components/m3/WavyProgress";

export function Impact() {
  return (
    <section aria-label="Impact" className="pb-18">
      <div className="wrap grid gap-4 md:grid-cols-3">
        <div className="flex flex-col gap-2.5 rounded-[48px_28px_28px_28px] bg-primary-container p-7 text-on-primary-container md:min-h-62">
          <span className="text-[clamp(56px,6vw,80px)] font-semibold leading-none tracking-[-0.04em] tabular-nums">−80%</span>
          <p className="m-0 text-[17px]">fewer customer support tickets after I identified pain points and optimized the UX.</p>
          <small className="mt-auto text-sm opacity-80">CAD+T GmbH</small>
        </div>
        <div className="flex flex-col gap-2.5 rounded-[28px] bg-tertiary-container p-7 text-on-tertiary-container md:min-h-62">
          <span className="text-[clamp(56px,6vw,80px)] font-semibold leading-none tracking-[-0.04em] tabular-nums">95%</span>
          <WavyProgress value={95} label="95 percent" />
          <p className="m-0 text-[17px]">of users configure joinery products in the web configurator without prior onboarding.</p>
          <small className="mt-auto text-sm opacity-80">CAD+T GmbH</small>
        </div>
        <div className="flex flex-col gap-2.5 rounded-[28px_28px_48px_28px] bg-surface-high p-7 md:min-h-62">
          <span className="text-[clamp(56px,6vw,80px)] font-semibold leading-none tracking-[-0.04em] tabular-nums">4</span>
          <p className="m-0 text-[17px]">roles in B2B software, from customer support to frontend development to product design.</p>
          <small className="mt-auto text-sm opacity-80">Since 2022</small>
        </div>
      </div>
    </section>
  );
}
