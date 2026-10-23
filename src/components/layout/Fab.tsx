import { useEffect, useState } from "react";
import { Icon } from "@/components/m3/Icon";

/** Extended FAB that leads to the contact form. Hidden at the top of the page and once the form is in view. */
export function Fab({ href = "#contact" }: { href?: string }) {
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      const contact = document.getElementById("contact");
      const contactVisible = contact ? contact.getBoundingClientRect().top < window.innerHeight : false;
      // Also step aside while the process carousel is pinned, so it doesn't cover the step dots.
      const process = document.getElementById("process")?.getBoundingClientRect();
      const processPinned = process ? process.top <= 80 && process.bottom >= window.innerHeight : false;
      setHidden(window.scrollY < 300 || contactVisible || processPinned);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={href}
      tabIndex={hidden ? -1 : undefined}
      aria-hidden={hidden || undefined}
      className={`state fixed z-30 inline-flex h-16 items-center gap-2.5 rounded-[20px] bg-primary-container px-5 text-base font-medium text-on-primary-container no-underline shadow-[0_4px_8px_3px_rgb(0_0_0/0.12),0_1px_3px_rgb(0_0_0/0.2)] transition-[border-radius,transform,opacity] duration-400 ease-spring hover:rounded-[32px] ${
        hidden ? "pointer-events-none translate-y-[140%] opacity-0" : ""
      }`}
      style={{ right: "max(24px, env(safe-area-inset-right, 0px))", bottom: "calc(24px + env(safe-area-inset-bottom, 0px))" }}
    >
      <Icon name="edit" />
      Contact
    </a>
  );
}
