import logo from "./assets/logo.svg";
import { LINKS } from "./links";
import { Download } from "./sections/Download";
import { Features } from "./sections/Features";
import { Hero } from "./sections/Hero";
import { More } from "./sections/More";
import { Publish } from "./sections/Publish";
import { Questions } from "./sections/Questions";
import { Registry } from "./sections/Registry";
import { Story } from "./sections/Story";

export function App() {
	return (
		<>
			<a className="skip" href="#main">
				Skip to content
			</a>
			<header className="top wrap">
				<a className="home" href="/">
					<img src={logo} alt="LaunchLeg" width="153" height="40" />
				</a>
				<nav aria-label="Main">
					<a href="#how">How it works</a>
					<a href="#features">Features</a>
					<a href="#publish">For publishers</a>
					<a href={LINKS.docs}>Docs</a>
					<a href={LINKS.source}>GitHub</a>
				</nav>
			</header>
			<main id="main">
				<Hero />
				<Story />
				<Registry />
				<Features />
				<More />
				<Publish />
				<Questions />
				<Download />
			</main>
			<footer className="wrap">
				<p>
					LaunchLeg is open source under the{" "}
					<a href={LINKS.license}>MIT license</a>.
				</p>
				<nav aria-label="Footer">
					<a href={LINKS.docs}>Docs</a>
					<a href={LINKS.troubleshooting}>Troubleshooting</a>
					<a href={LINKS.issues}>Report a problem</a>
				</nav>
			</footer>
		</>
	);
}
