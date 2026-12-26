/*
 * The last step of `yarn build`: writes the page's HTML into dist/index.html, so
 * search engines and visitors see the text before the scripts load.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { App } from "./App";

const FILE = "dist/index.html";
const PLACE = "<!--app-->";

const html = readFileSync(FILE, "utf8");
if (!html.includes(PLACE)) throw new Error(`${FILE} has no ${PLACE}`);
const page = renderToString(
	<StrictMode>
		<App />
	</StrictMode>,
);
writeFileSync(
	FILE,
	html.replace(PLACE, () => page),
);
