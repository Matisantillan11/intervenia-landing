import "~/app/globals.css";
import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import LandingPage from "~/app/landing/page";

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <LandingPage />
  </StrictMode>
);

// Production HTML is prerendered (scripts/prerender.mjs); dev starts empty.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
