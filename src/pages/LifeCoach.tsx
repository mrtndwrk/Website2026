import { TopAppBar } from "@/components/layout/TopAppBar";
import { Footer } from "@/components/layout/Footer";
import { Icon } from "@/components/m3/Icon";
import { LinkButton } from "@/components/m3/Button";
import { CompareSlider } from "@/components/m3/CompareSlider";
import { LIFE_COACH_URL, lifeCoachCaseStudy } from "@/content/site";
import home960 from "@/assets/img/life-coach-home-960.webp";
import home1600 from "@/assets/img/life-coach-home-1600.webp";
import home2048 from "@/assets/img/life-coach-home-2048.webp";
import wire960 from "@/assets/img/life-coach-wireframe-960.webp";
import wire1600 from "@/assets/img/life-coach-wireframe-1600.webp";
import wire2400 from "@/assets/img/life-coach-wireframe-2400.webp";

const facts = [
  { label: "Client", value: "Karolina, life and social coach" },
  { label: "Type", value: "B2C website" },
  { label: "Built with", value: "Elementor" },
  { label: "Accessibility", value: "WCAG AAA compliant" },
];

export function LifeCoach() {
  const [intro, journey, build] = lifeCoachCaseStudy;

  return (
    <>
      <TopAppBar base="/" fixedActive="work" />
      <main id="main">
        {/* The first screen shows the start of the case study: back link, title and the screenshot
            the home page card morphs into. The screenshot's height leaves room for the title. */}
        <section className="pb-12 pt-6">
          <div className="wrap">
            <LinkButton href="/#work" variant="text" icon="arrow_back" className="-ml-3.5 mb-4">
              All work
            </LinkButton>
            <span className="mb-3 flex h-7 w-fit items-center gap-1 rounded-full bg-primary pl-2 pr-2.5 text-[13px] font-medium text-on-primary">
              <Icon name="public-fill" size={16} />
              Case study
            </span>
            <h1 className="m-0 mb-6 max-w-[22ch] text-[clamp(36px,4.6vw,64px)] font-medium leading-[1.06] tracking-[-0.03em]">
              A calm, safe website for a life coach
            </h1>
            <figure className="m-0 overflow-hidden rounded-[32px] bg-primary-container p-[clamp(10px,2vw,24px)] md:rounded-[44px]">
              <img
                src={home1600}
                srcSet={`${home960} 960w, ${home1600} 1600w, ${home2048} 2048w`}
                sizes="(min-width: 1280px) 1200px, 100vw"
                alt="Homepage of the finished life coach website"
                width={1600}
                height={891}
                className="block aspect-[2/1] w-full rounded-[20px] object-cover object-top [view-transition-name:life-coach-shot] md:aspect-auto md:h-[clamp(240px,calc(100svh-440px),600px)]"
              />
            </figure>
            <dl className="m-0 mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {facts.map((f) => (
                <div key={f.label} className="rounded-3xl bg-surface-container px-5 py-4">
                  <dt className="text-sm text-on-surface-variant">{f.label}</dt>
                  <dd className="m-0 mt-0.5 text-[17px] font-medium">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <article className="wrap grid gap-16 py-18">
          <section className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
            <h2 className="m-0 text-[clamp(28px,3.2vw,40px)] font-medium leading-tight tracking-[-0.02em]">{intro.title}</h2>
            <p className="m-0 max-w-[62ch] text-lg leading-relaxed text-on-surface-variant">{intro.body}</p>
          </section>

          <section className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
            <h2 className="m-0 text-[clamp(28px,3.2vw,40px)] font-medium leading-tight tracking-[-0.02em]">{journey.title}</h2>
            <div className="grid gap-8">
              <p className="m-0 max-w-[62ch] text-lg leading-relaxed text-on-surface-variant">{journey.body}</p>
              <figure className="m-0">
                <div className="rounded-[28px] bg-surface-container p-3">
                  <CompareSlider
                    label="Compare the homepage wireframe with the finished homepage"
                    before={{ src: wire1600, srcSet: `${wire960} 960w, ${wire1600} 1600w, ${wire2400} 2400w`, label: "Wireframe" }}
                    after={{ src: home1600, srcSet: `${home960} 960w, ${home1600} 1600w, ${home2048} 2048w`, label: "Final website" }}
                  />
                </div>
                <figcaption className="mt-3 px-2 text-sm text-on-surface-variant">
                  Drag to compare the homepage wireframe with the finished website.
                  <span className="sr-only">
                    The wireframe shows the navigation, a name banner and placeholder blocks; the finished homepage keeps the
                    same structure with the logo, a quote banner and service cards.
                  </span>
                </figcaption>
              </figure>
            </div>
          </section>

          <section className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
            <h2 className="m-0 text-[clamp(28px,3.2vw,40px)] font-medium leading-tight tracking-[-0.02em]">{build.title}</h2>
            <div className="grid gap-6">
              <p className="m-0 max-w-[62ch] text-lg leading-relaxed text-on-surface-variant">{build.body}</p>
              <div>
                <LinkButton href={LIFE_COACH_URL} target="_blank" rel="noopener noreferrer" variant="tonal" icon="open_in_new">
                  Visit karolinapuskas.at
                </LinkButton>
              </div>
            </div>
          </section>
        </article>

        <section className="wrap pb-6">
          <div className="grid items-center gap-6 rounded-[32px] bg-feature p-[clamp(28px,5vw,56px)] text-on-feature md:grid-cols-[1fr_auto] md:rounded-[48px]">
            <div>
              <h2 className="m-0 mb-2 text-[clamp(28px,3.4vw,44px)] font-medium leading-tight tracking-[-0.025em]">
                Want to see the NDA work?
              </h2>
              <p className="m-0 text-lg opacity-80">I walk through my B2B projects in a call.</p>
            </div>
            <LinkButton href="/#contact" size="lg" className="!bg-feature-accent !text-on-feature-accent">
              Get in touch
            </LinkButton>
          </div>
        </section>
      </main>
      <Footer base="/" />
    </>
  );
}
