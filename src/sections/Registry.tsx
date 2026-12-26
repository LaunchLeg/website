import { useEffect, useRef, useState } from "react";
import { GAMES } from "../games";
import { useScene } from "../iso/useScene";
import { createRegistryScene } from "../scenes/registry";
import { Reveal } from "../scroll/Reveal";
import { useScrollProgress } from "../scroll/useScrollProgress";
import { Code } from "./Code";

const LISTED = GAMES.slice(0, 5);

const HEAD = `{
  "id": "night-shift",
  "name": "Night Shift Games",
  "description": "Old favourites, kept running",
  "apps": [
`;
const entry = ({ id, name }: (typeof LISTED)[number], last: boolean) =>
	`    {
      "id": "night.${id}",
      "name": "${name}",
      "launch": { "executable": "${name.replace(" ", "")}.exe" }
    }${last ? "" : ","}
`;

const FACTS = [
	{
		title: "Anyone can publish one",
		text: "A modding group, a private server, or you with a folder of old builds. A plain web address is enough.",
	},
	{
		title: "Change the file, and players have it",
		text: "The launcher reads its registries again when it starts and every few minutes, so new games and updates just appear.",
	},
	{
		title: "You decide which ones to trust",
		text: "A registry can't write outside its game's folder, and any script it wants to run is shown to you first.",
	},
];

export function Registry() {
	const [count, setCount] = useState(1);
	const area = useRef<HTMLDivElement>(null);
	const { canvas, scene } = useScene(createRegistryScene);
	useScrollProgress(area, (progress) =>
		setCount(1 + Math.round(progress * (LISTED.length - 1))),
	);
	useEffect(() => {
		const names = LISTED.slice(0, count).map(({ name }) => name);
		scene.current?.sync(names, count - 1);
	}, [scene, count]);

	return (
		<section className="wrap registry" id="registries">
			<Reveal className="intro">
				<h2>There's no store. There are registries.</h2>
				<p>
					A registry is a file that says which games there are, where to
					download them and how to start them. Each game in the file becomes a
					game in your launcher.
				</p>
			</Reveal>
			<div className="track" ref={area}>
				<div className="workbench" data-pin>
					<pre className="file">
						<Code>{HEAD}</Code>
						{LISTED.map((game, i) => (
							<span key={game.id} data-on={i < count}>
								<Code>{entry(game, i === LISTED.length - 1)}</Code>
							</span>
						))}
						<Code>{"  ]\n}"}</Code>
					</pre>
					<div data-pin>
						<canvas
							ref={canvas}
							role="img"
							aria-label="Each game in the file is a block on a platform"
						/>
						<p className="note">
							Made-up games, and a shortened file: a real one also lists
							pictures, versions and downloads.
						</p>
					</div>
				</div>
			</div>
			<div className="columns">
				{FACTS.map(({ title, text }, i) => (
					<Reveal key={title} order={i}>
						<h3>{title}</h3>
						<p>{text}</p>
					</Reveal>
				))}
			</div>
		</section>
	);
}
