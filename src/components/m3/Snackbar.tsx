import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { Icon, type IconName } from "./Icon";

type Tone = "info" | "success" | "error";

// Each tone gets an icon, so the outcome is clear at a glance; the text says the same in words.
const toneIcon: Partial<Record<Tone, { name: IconName; className: string }>> = {
  success: { name: "check_circle-fill", className: "text-success-on-inverse" },
  error: { name: "error-fill", className: "text-error-on-inverse" },
};
interface Message {
  id: number;
  text: string;
  tone: Tone;
}

const SnackbarContext = createContext<(text: string, tone?: Tone) => void>(() => {});

export function useSnackbar() {
  return useContext(SnackbarContext);
}

export function SnackbarProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState<Message | null>(null);
  const timer = useRef<number>();

  const show = useCallback((text: string, tone: Tone = "info") => {
    window.clearTimeout(timer.current);
    setMessage({ id: Date.now(), text, tone });
    timer.current = window.setTimeout(() => setMessage(null), 5000);
  }, []);

  return (
    <SnackbarContext.Provider value={show}>
      {children}
      <div role="status" aria-live="polite" className="contents">
        {message && (
          <div
            key={message.id}
            className="fixed left-1/2 z-50 flex max-w-[calc(100%-32px)] -translate-x-1/2 items-center gap-3 rounded-xl bg-inverse-surface py-3 pl-3.5 pr-2 text-sm text-inverse-on-surface shadow-lg [animation:rise_.35s_var(--ease-spring)]"
            style={{ bottom: "calc(24px + env(safe-area-inset-bottom, 0px))" }}
          >
            {toneIcon[message.tone] && (
              <Icon name={toneIcon[message.tone]!.name} size={24} className={`${toneIcon[message.tone]!.className} [animation:pop-in_.5s_var(--ease-spring)]`} />
            )}
            <span>{message.text}</span>
            <button
              type="button"
              onClick={() => setMessage(null)}
              className="state shrink-0 rounded-full px-3 py-2 font-medium text-inverse-primary"
            >
              Dismiss
            </button>
          </div>
        )}
      </div>
    </SnackbarContext.Provider>
  );
}
