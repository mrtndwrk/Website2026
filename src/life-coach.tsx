import { StrictMode } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { LifeCoach } from "@/pages/LifeCoach";
import { SnackbarProvider } from "@/components/m3/Snackbar";
import { installRipple } from "@/lib/ripple";
import { applyStoredTheme } from "@/lib/theme";
import { applyStoredSeed } from "@/lib/seed";
import "./styles/app.css";

// Always open the case study at its start, even in browsers that would restore an
// earlier scroll position for this page.
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
window.scrollTo(0, 0);
window.addEventListener("pageshow", () => window.scrollTo(0, 0));

applyStoredTheme();
applyStoredSeed();
installRipple();

// Render synchronously (the script is render-blocking) so the first frame already has the
// page content; cross-page view transitions need their target elements on that frame.
const root = createRoot(document.getElementById("root")!);
flushSync(() =>
  root.render(
    <StrictMode>
      <SnackbarProvider>
        <LifeCoach />
      </SnackbarProvider>
    </StrictMode>,
  ),
);
