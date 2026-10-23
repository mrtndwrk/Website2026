import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { SnackbarProvider } from "@/components/m3/Snackbar";
import { installRipple } from "@/lib/ripple";
import { applyStoredTheme } from "@/lib/theme";
import "./styles/app.css";

applyStoredTheme();
installRipple();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SnackbarProvider>
      <App />
    </SnackbarProvider>
  </StrictMode>,
);
