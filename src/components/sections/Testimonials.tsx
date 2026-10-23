import { Icon } from "@/components/m3/Icon";
import { SectionHeader } from "./SectionHeader";
import { testimonials } from "@/content/site";

const tones = [
  "bg-secondary-container text-on-secondary-container",
  "bg-tertiary-container text-on-tertiary-container",
  "bg-pink-container text-on-pink-container",
];

export function Testimonials() {
  return (
    <section aria-labelledby="testimonials-title" className="pb-18">
      <div className="wrap">
        <SectionHeader id="testimonials-title" title="What people I've worked with say" />
        <ul className="m-0 grid list-none gap-4 p-0 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <li key={t.role} className={`flex flex-col gap-5 rounded-[28px] p-7 ${tones[i % tones.length]}`}>
              <Icon name="format_quote-fill" size={36} />
              <blockquote className="m-0 flex-1 text-lg leading-relaxed">“{t.quote}”</blockquote>
              <p className="m-0 border-t border-current/20 pt-4 font-medium">
                {t.role}
                <span className="block text-sm font-normal opacity-80">Software industry</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
