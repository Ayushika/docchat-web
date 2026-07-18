import { hydrateRoot, createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";

const rootEl = document.getElementById("root");

const tree = (
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

if (rootEl.hasChildNodes()) {
  hydrateRoot(rootEl, tree);
} else {
  const root = createRoot(rootEl);
  root.render(tree);
}
