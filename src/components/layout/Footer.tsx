import { LINKEDIN_URL } from "@/content/site";

export function Footer({ base = "" }: { base?: string }) {
  return (
    <footer className="pt-12 text-sm text-on-surface-variant" style={{ paddingBottom: "calc(48px + env(safe-area-inset-bottom, 0px))" }}>
      <div className="wrap">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-outline-variant pt-6">
          <span>© 2026 Martin Dworak</span>
          <a href={`${base}#work`} className="no-underline hover:underline">Work</a>
          <a href={`${base}#experience`} className="no-underline hover:underline">Experience</a>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="no-underline hover:underline">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
