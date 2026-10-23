import { useState } from "react";
import { Icon } from "@/components/m3/Icon";
import { LinkButton } from "@/components/m3/Button";
import { Shape } from "@/components/m3/Shape";
import { SectionHeader } from "./SectionHeader";
import { CASE_STUDY_PATH, projects, type Access } from "@/content/site";
import { requestWalkthrough } from "./Contact";
import home960 from "@/assets/img/life-coach-home-960.webp";
import home1600 from "@/assets/img/life-coach-home-1600.webp";

type Filter = "all" | Access;

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "public", label: "Public" },
  { id: "nda", label: "Under NDA" },
];

export function Work() {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = projects.filter((p) => filter === "all" || p.access === filter);

  return (
    <section id="work" aria-labelledby="work-title" className="py-18">
      <div className="wrap">
        <SectionHeader id="work-title" title="Selected work" subtitle="Most of my client work is under NDA. I share those projects in a call.">
          <div role="group" aria-label="Filter projects" className="inline-flex overflow-hidden rounded-full shadow-[inset_0_0_0_1px_var(--md-outline)]">
            {filters.map((f, i) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={`state inline-flex h-10 items-center gap-1.5 px-4 text-sm font-medium ${i > 0 ? "border-l border-outline" : ""} ${
                  filter === f.id ? "bg-secondary-container text-on-secondary-container" : "text-on-surface"
                }`}
              >
                {filter === f.id && <Icon name="check" size={18} />}
                {f.label}
              </button>
            ))}
          </div>
        </SectionHeader>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {visible.map((p) =>
            p.access === "public" ? (
              <article
                key={p.id}
                className="grid items-center gap-8 rounded-[28px] bg-primary-container p-6 text-on-primary-container transition-[border-radius] duration-500 ease-spring hover:rounded-[44px] md:col-span-3 md:grid-cols-[.9fr_1.1fr] md:p-8"
              >
                <div className="grid gap-3.5">
                  <span className="inline-flex h-7 items-center gap-1 justify-self-start rounded-full bg-primary pl-2 pr-2.5 text-[13px] font-medium text-on-primary">
                    <Icon name="public-fill" size={16} />
                    Case study
                  </span>
                  <h3 className="m-0 text-[clamp(30px,3.4vw,44px)] font-medium leading-[1.15] tracking-[-0.025em]">{p.title}</h3>
                  <p className="m-0 text-lg">{p.summary}</p>
                  <div>
                    <LinkButton href={CASE_STUDY_PATH} icon="arrow_forward">
                      Read case study
                    </LinkButton>
                  </div>
                </div>
                <a href={CASE_STUDY_PATH} tabIndex={-1} aria-hidden="true" className="block aspect-[16/10] overflow-hidden rounded-[20px] bg-surface">
                  <img
                    src={home960}
                    srcSet={`${home960} 960w, ${home1600} 1600w`}
                    sizes="(min-width: 900px) 640px, 100vw"
                    alt=""
                    width={960}
                    height={535}
                    loading="lazy"
                    className="block h-full w-full object-cover object-top [view-transition-name:life-coach-shot]"
                  />
                </a>
              </article>
            ) : (
              <article
                key={p.id}
                className="group flex flex-col gap-3 rounded-[28px] bg-surface-container p-6 transition-[border-radius] duration-500 ease-spring hover:rounded-[44px]"
              >
                <div className="grid h-30 place-items-center rounded-[20px] bg-surface-high">
                  <Shape
                    shape={p.shape ?? "cookie6"}
                    className="grid size-18 place-items-center bg-amber-container text-on-amber-container group-hover:rotate-45"
                  >
                    <Icon name="lock-fill" />
                  </Shape>
                </div>
                <span className="inline-flex h-7 items-center gap-1 self-start rounded-full bg-amber-container pl-2 pr-2.5 text-[13px] font-medium text-on-amber-container">
                  <Icon name="lock" size={16} />
                  Under NDA
                </span>
                <h3 className="m-0 text-[26px] font-medium leading-[1.15] tracking-[-0.015em]">{p.title}</h3>
                <p className="m-0 text-on-surface-variant">{p.summary}</p>
                <div className="mt-auto">
                  <LinkButton href="#contact" variant="text" onClick={requestWalkthrough}>
                    Request a walkthrough
                  </LinkButton>
                </div>
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
