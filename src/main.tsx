import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// Fontes instaladas pelo npm: entram no build junto com o app
import "@fontsource-variable/fraunces";
import "@fontsource/plus-jakarta-sans/latin-400.css";
import "@fontsource/plus-jakarta-sans/latin-500.css";
import "@fontsource/plus-jakarta-sans/latin-600.css";
import "@fontsource/plus-jakarta-sans/latin-700.css";

import "./style.css";
import App from "./App.tsx";

// Desenha o componente App dentro da <div id="root"> do index.html
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
