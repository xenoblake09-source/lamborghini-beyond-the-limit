import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

const root = createRoot(document.getElementById("root")!);

/**
 * The layout is built around the measurements of the display face, so wait for
 * it before the first paint. The timeout means a font problem never blocks the page.
 */
const fontsReady = Promise.race([
  Promise.all([
    document.fonts.load("800 1em Saira"),
    document.fonts.load('400 1em "Hanken Grotesk"'),
  ]),
  new Promise((resolve) => setTimeout(resolve, 1200)),
]);

fontsReady
  .catch(() => undefined)
  .then(() => {
    root.render(
      <StrictMode>
        <App />
      </StrictMode>,
    );
  });
