import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { LifeCoach } from "@/pages/LifeCoach";
import { SnackbarProvider } from "@/components/m3/Snackbar";
import { installRipple } from "@/lib/ripple";
import { applyStoredTheme } from "@/lib/theme";
import "./styles/app.css";

applyStoredTheme();
installRipple();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SnackbarProvider>
      <LifeCoach />
    </SnackbarProvider>
  </StrictMode>,
);
