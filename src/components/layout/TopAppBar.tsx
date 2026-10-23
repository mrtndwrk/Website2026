import { useEffect, useRef, useState } from "react";
import { Icon, type IconName } from "@/components/m3/Icon";
import { LinkButton } from "@/components/m3/Button";
import { Shape } from "@/components/m3/Shape";
import { useTheme } from "@/lib/theme";

const links: { id: string; label: string; icon: IconName }[] = [
  { id: "top", label: "Home", icon: "home" },
  { id: "work", label: "Work", icon: "work" },
  { id: "process", label: "Process", icon: "route" },
  { id: "experience", label: "Experience", icon: "history" },
  { id: "about", label: "About", icon: "person" },
];

interface TopAppBarProps {
  /** "" on the home page, "/" on other pages so links lead back home. */
  base?: string;
  /** Section to mark as current when it can't be read from the scroll position. */
  fixedActive?: string;
}

export function TopAppBar({ base = "", fixedActive }: TopAppBarProps) {
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(fixedActive ?? "top");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const firstDrawerLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      if (fixedActive) return;
      const y = window.scrollY + window.innerHeight / 3;
      let current = "top";
      for (const id of [...links.map((l) => l.id), "contact"]) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [fixedActive]);

  useEffect(() => {
    if (!drawerOpen) return;
    firstDrawerLink.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen]);

  const closeDrawer = () => {
    setDrawerOpen(false);
    menuButton.current?.focus();
  };

  const href = (id: string) => (id === "top" ? `${base}#top` : `${base}#${id}`);

  return (
    <>
      <header
        className={`sticky z-40 transition-colors duration-200 ${scrolled ? "bg-surface-container" : "bg-surface"}`}
        style={{ top: "env(safe-area-inset-top, 0px)" }}
      >
        <div className="wrap flex h-[72px] items-center gap-2">
          <a href={href("top")} className="mr-4 flex items-center gap-3 whitespace-nowrap text-xl font-medium no-underline">
            <Shape shape="cookie4" className="grid size-9 place-items-center bg-primary-container text-[15px] font-bold text-on-primary-container">
              MD
            </Shape>
            Martin Dworak
          </a>

          <nav aria-label="Sections" className="hidden gap-1 md:flex">
            {links.map((l) => (
              <a
                key={l.id}
                href={href(l.id)}
                aria-current={active === l.id ? "true" : undefined}
                className={`state inline-flex h-10 items-center rounded-full px-4 text-[15px] font-medium no-underline transition-colors ${
                  active === l.id ? "bg-secondary-container text-on-secondary-container" : "text-on-surface-variant"
                }`}
              >
                {l.label}
              </a>
            ))}
            <div className="mt-auto border-t border-outline-variant pt-3">
              <button
                type="button"
                onClick={toggle}
                role="switch"
                aria-checked={theme === "dark"}
                className="state flex h-14 w-full items-center gap-3 rounded-full px-4 text-left font-medium text-on-surface-variant"
              >
                <Icon name={theme === "dark" ? "dark_mode" : "light_mode"} />
                <span className="flex-1">Dark theme</span>
                <span
                  aria-hidden="true"
                  className={`relative inline-flex h-8 w-13 items-center rounded-full transition-colors duration-200 ${
                    theme === "dark" ? "bg-primary" : "bg-surface-high shadow-[inset_0_0_0_2px_var(--md-outline)]"
                  }`}
                >
                  <span
                    className={`absolute rounded-full transition-all duration-300 ease-spring ${
                      theme === "dark" ? "left-6 size-6 bg-on-primary" : "left-2 size-4 bg-outline"
                    }`}
                  />
                </span>
              </button>
            </div>
          </nav>

          <span className="flex-1" />

          {/* On wide screens the theme switch sits in the bar; on phones it lives at the bottom of the menu. */}
          <button
            type="button"
            onClick={toggle}
            className="state press-morph inline-grid size-12 place-items-center rounded-3xl text-on-surface-variant max-md:hidden"
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          >
            <Icon name={theme === "dark" ? "light_mode" : "dark_mode"} />
          </button>
          <LinkButton href={href("contact")} className="max-md:hidden">
            Get in touch
          </LinkButton>
          <button
            ref={menuButton}
            type="button"
            className="state press-morph inline-grid size-12 place-items-center rounded-3xl text-on-surface-variant md:hidden"
            aria-label="Open navigation"
            aria-expanded={drawerOpen}
            aria-controls="nav-drawer"
            onClick={() => setDrawerOpen(true)}
          >
            <Icon name="menu" />
          </button>
        </div>
      </header>

      {drawerOpen && (
        <>
          <div className="fixed inset-0 z-50 bg-[var(--md-scrim)]" onClick={closeDrawer} aria-hidden="true" />
          <nav
            id="nav-drawer"
            aria-label="Navigation"
            className="fixed inset-y-0 right-0 z-50 flex w-[min(320px,86vw)] flex-col gap-1 rounded-l-2xl bg-surface-low pl-3 [animation:slide-in-right_.35s_var(--ease-emphasized)]"
            style={{
              paddingRight: "max(12px, env(safe-area-inset-right, 0px))",
              paddingTop: "max(16px, env(safe-area-inset-top, 0px))",
              paddingBottom: "max(16px, env(safe-area-inset-bottom, 0px))",
            }}
          >
            <div className="flex items-center justify-between px-4 pb-2 pt-1">
              <span className="text-sm font-medium text-on-surface-variant">Martin Dworak</span>
              <button type="button" onClick={closeDrawer} aria-label="Close navigation" className="state inline-grid size-10 place-items-center rounded-full text-on-surface-variant">
                <Icon name="close" />
              </button>
            </div>
            {[...links, { id: "contact", label: "Contact", icon: "mail" as IconName }].map((l, i) => (
              <a
                key={l.id}
                ref={i === 0 ? firstDrawerLink : undefined}
                href={href(l.id)}
                onClick={() => setDrawerOpen(false)}
                className={`state flex h-14 items-center gap-3 rounded-full px-4 font-medium no-underline ${
                  active === l.id ? "bg-secondary-container text-on-secondary-container" : "text-on-surface-variant"
                }`}
              >
                <Icon name={l.icon} />
                {l.label}
              </a>
            ))}
            <div className="mt-auto border-t border-outline-variant pt-3">
              <button
                type="button"
                onClick={toggle}
                role="switch"
                aria-checked={theme === "dark"}
                className="state flex h-14 w-full items-center gap-3 rounded-full px-4 text-left font-medium text-on-surface-variant"
              >
                <Icon name={theme === "dark" ? "dark_mode" : "light_mode"} />
                <span className="flex-1">Dark theme</span>
                <span
                  aria-hidden="true"
                  className={`relative inline-flex h-8 w-13 items-center rounded-full transition-colors duration-200 ${
                    theme === "dark" ? "bg-primary" : "bg-surface-high shadow-[inset_0_0_0_2px_var(--md-outline)]"
                  }`}
                >
                  <span
                    className={`absolute rounded-full transition-all duration-300 ease-spring ${
                      theme === "dark" ? "left-6 size-6 bg-on-primary" : "left-2 size-4 bg-outline"
                    }`}
                  />
                </span>
              </button>
            </div>
          </nav>
        </>
      )}
    </>
  );
}
