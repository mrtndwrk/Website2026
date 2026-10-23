import { useState } from "react";
import { Icon } from "@/components/m3/Icon";
import { SectionHeader } from "./SectionHeader";
import { additionalExperience, experience } from "@/content/site";

// Logos are picked up from src/assets/logos/<slug>.(svg|png|webp). A company
// without a file shows its initials instead.
const logoFiles = import.meta.glob<string>("../../assets/logos/*.{svg,png,webp}", {
  eager: true,
  import: "default",
});
const logos: Record<string, string> = Object.fromEntries(
  Object.entries(logoFiles).map(([path, url]) => [path.split("/").pop()!.replace(/\.\w+$/, ""), url]),
);

function initials(name: string) {
  return name
    .replace(/\b(GmbH|SE)\b/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
}

// How each logo sits in its tile. CAD+T gets a tile in its own navy, Erste and
// New Work bring their own shape and sit on the page, EBCONT sits on white.
const logoTiles: Record<string, string> = {
  cadt: "bg-[#002c48] p-1",
  "erste-digital": "bg-transparent",
  "new-work": "bg-transparent p-0.5",
  ebcont: "bg-white p-2.5 shadow-[inset_0_0_0_1px_var(--md-outline-variant)]",
};

function CompanyLogo({ slug, name, open }: { slug: string; name: string; open: boolean }) {
  const src = logos[slug];
  return (
    <span
      className={`grid size-12 shrink-0 place-items-center overflow-hidden transition-[border-radius] duration-400 ease-spring sm:size-14 ${
        open ? "rounded-[28px]" : "rounded-2xl"
      } ${src ? (logoTiles[slug] ?? "bg-white p-2") : "bg-secondary-container text-on-secondary-container"}`}
    >
      {src ? (
        <img src={src} alt={`${name} logo`} className="max-h-full max-w-full object-contain" />
      ) : (
        <span className="text-base font-semibold" aria-hidden="true">
          {initials(name)}
        </span>
      )}
    </span>
  );
}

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
        <div className="grid gap-3">
          {experience.map((job, i) => {
            const isOpen = open.has(i);
            return (
              <div
                key={job.organization}
                className={`rounded-[28px] transition-colors duration-300 ${isOpen ? "bg-surface-high" : "bg-surface-container"}`}
              >
                <button
                  type="button"
                  id={`job-${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`job-${i}-details`}
                  onClick={() => toggle(i)}
                  className="state grid w-full grid-cols-[48px_minmax(0,1fr)_auto] items-center gap-4 rounded-[28px] p-4 pr-5 text-left sm:grid-cols-[56px_minmax(0,1fr)_auto] sm:p-5 sm:pr-6"
                >
                  <CompanyLogo slug={job.logo} name={job.organization} open={isOpen} />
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
                    <ul className="m-0 grid list-disc gap-2 pb-7 pl-10 pr-6 pt-3 sm:pt-4 text-on-surface-variant marker:text-primary sm:pl-[100px]">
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

        <h3 className="m-0 mt-10 mb-4 text-xl font-medium">Additional experience</h3>
        <ul className="m-0 grid list-none gap-x-8 p-0 md:grid-cols-2">
          {additionalExperience.map((job) => (
            <li
              key={`${job.title}-${job.period}`}
              className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 border-b border-outline-variant py-3.5"
            >
              <span>
                <span className="font-medium">{job.title}</span>
                <span className="text-on-surface-variant">, {job.organization}</span>
              </span>
              <span className="text-sm text-on-surface-variant tabular-nums">{job.period}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
