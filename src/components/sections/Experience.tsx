import { useState } from "react";
import { Icon } from "@/components/m3/Icon";
import { SectionHeader } from "./SectionHeader";
import { experience } from "@/content/site";

export function Experience() {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <section id="experience" aria-labelledby="experience-title" className="py-18">
      <div className="wrap">
        <SectionHeader id="experience-title" title="Experience" subtitle="A timeline of my professional journey." />
        <div className="grid gap-0.5 rounded-[28px] bg-surface-container p-2">
          {experience.map((job, i) => {
            const isOpen = open.has(i);
            return (
              <div key={job.organization} className="rounded-[20px] bg-surface">
                <button
                  type="button"
                  id={`job-${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`job-${i}-details`}
                  onClick={() => toggle(i)}
                  className="state grid w-full grid-cols-[44px_minmax(0,1fr)_auto] items-center gap-4 rounded-[20px] py-4 pl-4 pr-5 text-left sm:grid-cols-[56px_minmax(0,1fr)_auto]"
                >
                  <span
                    className={`grid size-11 place-items-center transition-[border-radius,background-color] duration-400 ease-spring sm:size-14 ${
                      isOpen ? "rounded-[28px] bg-primary text-on-primary" : "rounded-2xl bg-secondary-container text-on-secondary-container"
                    }`}
                  >
                    <Icon name={job.icon} />
                  </span>
                  <span>
                    <span className="block text-lg font-medium">{job.title}</span>
                    <span className="block text-sm text-on-surface-variant">
                      {job.organization}, {job.period}
                    </span>
                  </span>
                  <Icon
                    name="keyboard_arrow_down"
                    className={`text-on-surface-variant transition-transform duration-300 ease-spring ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
                <div
                  id={`job-${i}-details`}
                  role="region"
                  aria-labelledby={`job-${i}`}
                  className={`grid transition-[grid-template-rows] duration-400 ease-emphasized ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden" aria-hidden={!isOpen}>
                    <ul className="m-0 grid list-disc gap-2 pb-5 pl-9 pr-6 text-on-surface-variant marker:text-primary sm:pl-23">
                      {job.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
