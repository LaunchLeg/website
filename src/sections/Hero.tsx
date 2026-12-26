import { useSyncExternalStore } from "react";
import { isStill } from "../iso/scene";
import { useScene } from "../iso/useScene";
import { LINKS } from "../links";
import { createPlatform } from "../scenes/platform";
import { useScroll } from "../scroll/useScrollProgress";

function visitorSystem() {
	const agent = navigator.userAgent;
	if (agent.includes("Windows")) return "Windows";
	if (/Linux|X11/.test(agent) && !agent.includes("Android")) return "Linux";
	return "";
}
const never = () => () => {};

export function Hero() {
	const { canvas, scene } = useScene(createPlatform);
	useScroll(() => {
		if (!isStill()) scene.current?.raise(Math.min(1.4, scrollY / 350));
	});
	/* Not known in the prerendered page */
	const system = useSyncExternalStore(never, visitorSystem, () => "");

	return (
		<section className="hero">
			{/* biome-ignore lint/a11y/noAriaHiddenOnFocusable: a canvas without tabindex takes no focus */}
			<canvas ref={canvas} aria-hidden="true" />
			<div className="wrap">
				<div className="hero-text">
					<h1>A game launcher with no store in it</h1>
					<p className="lead">
						You add lists of games that people publish. LaunchLeg installs them,
						keeps them updated and handles the mods. It's free and open source.
					</p>
					<div className="actions">
						<a className="button primary large" href={LINKS.releases}>
							{system ? `Download for ${system}` : "Download LaunchLeg"}
						</a>
						<a className="button large" href={LINKS.source}>
							View the source
						</a>
					</div>
					<p className="note">For Windows and Linux. No account needed.</p>
				</div>
			</div>
		</section>
	);
}
