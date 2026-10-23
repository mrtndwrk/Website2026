import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";

type Tone = "info" | "error";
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
            className="fixed left-1/2 z-50 flex max-w-[calc(100%-32px)] -translate-x-1/2 items-center gap-4 rounded-lg bg-inverse-surface py-3.5 pl-4 pr-2 text-sm text-inverse-on-surface shadow-lg [animation:rise_.35s_var(--ease-spring)]"
            style={{ bottom: "calc(24px + env(safe-area-inset-bottom, 0px))" }}
          >
            <span className={message.tone === "error" ? "text-error-on-inverse" : undefined}>{message.text}</span>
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
