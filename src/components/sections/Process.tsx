import { Icon } from "@/components/m3/Icon";
import { Shape } from "@/components/m3/Shape";
import { SectionHeader } from "./SectionHeader";
import { processSteps } from "@/content/site";
import type { ShapeName } from "@/lib/shapes";

const looks: { shape: ShapeName; tone: string }[] = [
  { shape: "cookie9", tone: "bg-primary-container text-on-primary-container" },
  { shape: "clover", tone: "bg-secondary-container text-on-secondary-container" },
  { shape: "sunny", tone: "bg-tertiary-container text-on-tertiary-container" },
  { shape: "cookie6", tone: "bg-pink-container text-on-pink-container" },
  { shape: "squircle", tone: "bg-amber-container text-on-amber-container" },
];

export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="bg-surface-low py-18">
      <div className="wrap">
        <SectionHeader id="process-title" title="How I simplify complexity" subtitle="A systematic approach to solving complex design challenges." />
        <ol className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((step, i) => (
            <li key={step.title} className="grid content-start gap-3 rounded-3xl p-6 shadow-[inset_0_0_0_1px_var(--md-outline-variant)]">
              <div className="flex items-center justify-between">
                <Shape shape={looks[i].shape} className={`grid size-12 place-items-center ${looks[i].tone}`}>
                  <Icon name={step.icon} />
                </Shape>
                <span className="text-sm font-medium text-on-surface-variant">Step {i + 1}</span>
              </div>
              <h3 className="m-0 mt-1.5 text-xl font-medium">{step.title}</h3>
              <p className="m-0 text-[15px] text-on-surface-variant">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
