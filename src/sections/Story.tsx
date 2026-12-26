import { useRef, useState } from "react";
import { useScroll } from "../scroll/useScrollProgress";
import { AppWindow } from "../window/AppWindow";

const STEPS = [
	{
		title: "Add a registry",
		text: "Open the link on its website, or paste its address. LaunchLeg shows you what's in it and asks before adding it.",
		detail: "Add as many as you like. They refresh by themselves.",
	},
	{
		title: "Pick a game",
		text: "Every game from every registry you added is in one list, with search and tags.",
		detail:
			"If two registries offer the same game, it shows once and you choose which copy to use.",
	},
	{
		title: "Install it",
		text: "You see the folder, the size and your free space first. Then it downloads, unpacks and checks the files for you.",
		detail:
			"Pause whenever you want. If the connection drops, it tries again by itself.",
	},
	{
		title: "Play",
		text: "Press Launch. The game stays in your library with its play time, saves and mods.",
		detail: "Ctrl K finds and launches any game from anywhere in the launcher.",
	},
];
const INSTALL = 2;

/** The launcher from empty to playing: scrolling through the steps runs it. */
export function Story() {
	const list = useRef<HTMLOListElement>(null);
	const [step, setStep] = useState(0);
	const [percent, setPercent] = useState(0);

	useScroll(() => {
		if (!list.current) return;
		const line = innerHeight * 0.62;
		const boxes = [...list.current.children].map((item) =>
			item.getBoundingClientRect(),
		);
		setStep(Math.max(0, boxes.filter(({ top }) => top < line).length - 1));
		const { top, height } = boxes[INSTALL];
		const done = (line - top) / (height * 0.8);
		setPercent(Math.round(Math.min(1, Math.max(0, done)) * 100));
	});

	return (
		<section className="wrap story" id="how">
			<div className="intro">
				<h2>From empty to playing in four steps</h2>
			</div>
			<div className="story-body">
				<ol ref={list}>
					{STEPS.map(({ title, text, detail }, i) => (
						<li key={title} data-on={i === step}>
							<h3>{title}</h3>
							<p>{text}</p>
							<p className="note">{detail}</p>
						</li>
					))}
				</ol>
				<div className="story-window">
					<div className="app-frame">
						<AppWindow step={step} percent={percent} />
					</div>
				</div>
			</div>
		</section>
	);
}
