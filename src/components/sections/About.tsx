import { Icon, type IconName } from "@/components/m3/Icon";
import { SectionHeader } from "./SectionHeader";
import { degreeProjects, developmentSkills, tools } from "@/content/site";

const focusAreas: { icon: IconName; label: string }[] = [
  { icon: "devices", label: "Product design" },
  { icon: "cloud", label: "B2B SaaS" },
  { icon: "account_balance", label: "Fintech" },
  { icon: "widgets", label: "Design systems" },
  { icon: "accessibility_new", label: "Accessibility" },
];

const facts: { icon: IconName; title: string; detail: string; tone: string; iconTone: string; bullets?: string[] }[] = [
  {
    icon: "school",
    title: "BSc Software Engineering",
    detail: "University of Applied Sciences Burgenland",
    tone: "bg-tertiary-container text-on-tertiary-container",
    iconTone: "text-tertiary",
    bullets: degreeProjects,
  },
  {
    icon: "location_on",
    title: "Based in Mattersburg (Burgenland), Austria",
    detail: "German (native), English (C1)",
    tone: "bg-secondary-container text-on-secondary-container",
    iconTone: "text-primary",
  },
];

const toolTones = [
  "bg-primary-container text-on-primary-container",
  "bg-pink-container text-on-pink-container",
  "bg-amber-container text-on-amber-container",
  "bg-tertiary-container text-on-tertiary-container",
];

const chip =
  "inline-flex h-8 items-center gap-1.5 rounded-lg bg-surface px-3 text-sm font-medium text-on-surface-variant shadow-[inset_0_0_0_1px_var(--md-outline-variant)]";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="pb-18">
      <div className="wrap">
        <SectionHeader id="about-title" title="About me" />
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-[28px] bg-surface-container p-8">
            <p className="m-0 mb-4 max-w-[34em] text-xl leading-relaxed">
              I started in customer support, moved into frontend development and now design the kind of tools I used to
              troubleshoot.
            </p>
            <p className="m-0 max-w-[34em] text-[17px] leading-relaxed text-on-surface-variant">
              My background in software engineering gives me a unique perspective on the intersection of design and
              development. When I'm not designing, you'll find me in the gym, exploring new design trends, or tinkering
              with experimental side projects and creative coding.
            </p>
            <h3 className="m-0 mt-8 mb-3 text-base font-medium">What I focus on</h3>
            <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
              {focusAreas.map((f) => (
                <li key={f.label} className={`${chip} pl-2.5 pr-3.5`}>
                  <Icon name={f.icon} size={18} className="text-primary" />
                  {f.label}
                </li>
              ))}
            </ul>
          </div>
          <ul className="m-0 flex list-none flex-col gap-4 p-0">
            {facts.map((f) => (
              <li
                key={f.title}
                className={`grid grid-cols-[48px_minmax(0,1fr)] gap-x-4 rounded-[28px] p-6 ${f.bullets ? "flex-1 content-start" : "items-center"} ${f.tone}`}
              >
                <span className={`grid size-12 place-items-center rounded-full bg-surface ${f.iconTone}`}>
                  <Icon name={f.icon} />
                </span>
                <span className="self-center">
                  <span className="block text-[17px] font-medium">{f.title}</span>
                  <span className="block text-[15px]">{f.detail}</span>
                </span>
                {f.bullets && (
                  <div className="col-span-2 mt-5 border-t border-current/20 pt-4">
                    <p className="m-0 mb-2 text-sm font-medium">Projects during my studies</p>
                    <ul className="m-0 grid list-disc gap-2 pl-5 text-[15px] leading-relaxed">
                      {f.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>

        <h3 className="m-0 mt-12 mb-4 text-[clamp(24px,2.4vw,30px)] font-medium tracking-[-0.015em]">Tools I use, and what for</h3>
        <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {tools.map((t, i) => (
            <li key={t.name} className={`flex flex-col gap-4 rounded-[28px] p-6 ${toolTones[i % toolTones.length]}`}>
              <span className="text-[22px] font-medium leading-tight">{t.name}</span>
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0" aria-label={`What I use ${t.name} for`}>
                {t.uses.map((u) => (
                  <li key={u} className={chip}>
                    {u}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3 rounded-[28px] bg-surface-container px-6 py-5">
          <span className="inline-flex items-center gap-2 font-medium">
            <Icon name="code" className="text-primary" />
            I also write code
          </span>
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
            {developmentSkills.map((s) => (
              <li key={s} className={chip}>
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
