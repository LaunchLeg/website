import "@fontsource/roboto/latin-400.css";
import "@fontsource/roboto/latin-500.css";
import "@fontsource/roboto/latin-600.css";
import "@fontsource/roboto-mono/latin-400.css";
import "./style.css";
import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "./App";

const root = document.getElementById("root");
if (!root) throw new Error("index.html has no #root");

const app = (
	<StrictMode>
		<App />
	</StrictMode>
);
/* A build already has the page in its HTML (prerender.tsx); the dev server doesn't */
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
