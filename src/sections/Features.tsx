import {
	RiCheckLine,
	RiGithubLine,
	RiGlobalLine,
	RiHardDrive3Line,
	RiShareLine,
	RiSteamLine,
} from "@remixicon/react";
import { useEffect, useRef, useState } from "react";
import { useScene } from "../iso/useScene";
import { createInstallScene, FILES } from "../scenes/install";
import { createModsScene } from "../scenes/mods";
import { createVersionsScene } from "../scenes/versions";
import { Reveal } from "../scroll/Reveal";
import { useScrollProgress } from "../scroll/useScrollProgress";

const SOURCES = [
	{ icon: RiSteamLine, name: "Steam", text: "with an account that owns it" },
	{ icon: RiGlobalLine, name: "Web links", text: "from any server" },
	{
		icon: RiHardDrive3Line,
		name: "File hosts",
		text: "where you press download",
	},
	{
		icon: RiGithubLine,
		name: "GitHub releases",
		text: "a fixed one or the newest",
	},
	{ icon: RiShareLine, name: "Torrents", text: "without another program" },
];

/* One layer of the block game each */
const JOBS = [
	{ name: "Game files", source: "Steam" },
	{ name: "Community patch", source: "GitHub release" },
	{ name: "Map pack", source: "Torrent" },
];
const LAYER = FILES / JOBS.length;

function Downloads() {
	const [files, setFiles] = useState(0);
	const area = useRef<HTMLDivElement>(null);
	const { canvas, scene } = useScene(createInstallScene);
	useScrollProgress(area, (progress) => setFiles(Math.round(progress * FILES)));
	useEffect(() => {
		scene.current?.sync(files);
	}, [scene, files]);

	return (
		<div className="feature">
			<Reveal className="feature-text">
				<h2>One queue for every kind of download</h2>
				<p>
					A game can take its files from several places at once. LaunchLeg gets
					them in order, unpacks them, applies the patches and checks the
					result.
				</p>
				<ul className="sources">
					{SOURCES.map(({ icon: Icon, name, text }) => (
						<li key={name}>
							<Icon />
							<b>{name}</b> {text}
						</li>
					))}
				</ul>
				<p>
					Limit the speed, download only at night, or have it slow down while
					you play. When files go missing later, <b>Verify files</b> brings back
					just those.
				</p>
			</Reveal>
			<div className="track" ref={area}>
				<div className="feature-show" data-pin>
					<canvas
						ref={canvas}
						role="img"
						aria-label="A game being built out of blocks as its files arrive"
					/>
					<div className="panel" aria-hidden="true">
						{JOBS.map(({ name, source }, i) => {
							const done = Math.min(1, Math.max(0, files / LAYER - i));
							const state =
								done === 1
									? "Done"
									: done || files === i * LAYER
										? `${Math.round(done * 100)}%`
										: "Queued";
							return (
								<div className="job" key={name}>
									<b>{name}</b>
									<span>{source}</span>
									<em>{state}</em>
									<i>
										<i style={{ transform: `scaleX(${done})` }} />
									</i>
								</div>
							);
						})}
					</div>
				</div>
			</div>
		</div>
	);
}

const MODS = [
	{ name: "Wide screen", text: "Fills modern monitors" },
	{ name: "Sharper art", text: "Textures at four times the size" },
	{ name: "Extra levels", text: "Needs Sharper art" },
];
const createMods = (canvas: HTMLCanvasElement) =>
	createModsScene(
		canvas,
		"Old Harbour",
		MODS.map(({ name }) => name),
	);
/* Extra levels needs Sharper art, as its description says */
const NEEDED = 1;
const NEEDS = 2;

function Mods() {
	const [on, setOn] = useState(() => MODS.map(() => false));
	/* Scrolling turns the mods on, until someone takes over the switches */
	const [taken, setTaken] = useState(false);
	const area = useRef<HTMLDivElement>(null);
	const { canvas, scene } = useScene(createMods);
	useScrollProgress(area, (progress) => {
		if (taken) return;
		const count = Math.round(progress * MODS.length);
		if (on.filter(Boolean).length !== count) {
			setOn(MODS.map((_, i) => i < count));
		}
	});
	useEffect(() => {
		scene.current?.sync(on);
	}, [scene, on]);

	function toggle(index: number) {
		const next = on.map((value, i) => (i === index ? !value : value));
		if (index === NEEDS && next[NEEDS]) next[NEEDED] = true;
		if (index === NEEDED && !next[NEEDED]) next[NEEDS] = false;
		setTaken(true);
		setOn(next);
	}

	return (
		<div className="feature flipped">
			<Reveal className="feature-text">
				<h2>Mods that go on and come off cleanly</h2>
				<p>
					Each mod is a switch. Turn one off, and the files it changed go back
					to how they were.
				</p>
				<ul className="checks">
					<li>
						<RiCheckLine />
						Mods that need each other come on together, and the ones that clash
						are blocked.
					</li>
					<li>
						<RiCheckLine />
						You set the load order when two mods bring the same file.
					</li>
					<li>
						<RiCheckLine />
						Profiles keep a whole setup. Share one as a file, or as a code in a
						chat.
					</li>
					<li>
						<RiCheckLine />
						Add your own from a file, or browse Thunderstore for games that use
						it.
					</li>
				</ul>
			</Reveal>
			<div className="track" ref={area}>
				<div className="feature-show" data-pin>
					<canvas
						ref={canvas}
						role="img"
						aria-label="Mods stacking up on a game, a block for each"
					/>
					<div className="panel">
						{MODS.map(({ name, text }, i) => (
							<button
								type="button"
								role="switch"
								aria-checked={on[i]}
								className="mod"
								key={name}
								onClick={() => toggle(i)}
							>
								<b>{name}</b>
								<span>{text}</span>
								<i data-on={on[i]} />
							</button>
						))}
					</div>
				</div>
			</div>
		</div>
	);
}

const VERSIONS = [
	{ name: "2.0", text: "The newest one, with the new engine" },
	{ name: "1.4", text: "The last one most mods work with" },
	{ name: "1.0", text: "The way it was on release day" },
];
const createVersions = (canvas: HTMLCanvasElement) =>
	createVersionsScene(
		canvas,
		VERSIONS.map(({ name }) => name),
	);

function Versions() {
	const [picked, setPicked] = useState(0);
	const [taken, setTaken] = useState(false);
	const area = useRef<HTMLDivElement>(null);
	const { canvas, scene } = useScene(createVersions);
	useScrollProgress(area, (progress) => {
		if (!taken) setPicked(Math.round(progress * (VERSIONS.length - 1)));
	});
	useEffect(() => {
		scene.current?.sync(picked);
	}, [scene, picked]);

	return (
		<div className="feature">
			<Reveal className="feature-text">
				<h2>Keep the version you liked better</h2>
				<p>
					A registry can offer old builds next to the newest, even ones Steam no
					longer lists. Each installs into its own folder, with its own mods and
					settings.
				</p>
				<p>
					Updates don't surprise you either. LaunchLeg tells you when there is
					one, and you decide whether it waits, installs by itself or never
					shows up.
				</p>
			</Reveal>
			<div className="track" ref={area}>
				<div className="feature-show" data-pin>
					<canvas
						ref={canvas}
						role="img"
						aria-label="Three versions of a game as steps, with the bright block on one of them"
					/>
					<div className="panel">
						{VERSIONS.map(({ name, text }, i) => (
							<button
								type="button"
								aria-pressed={i === picked}
								className="version"
								key={name}
								onClick={() => {
									setTaken(true);
									setPicked(i);
								}}
							>
								<b>{name}</b>
								<span>{text}</span>
							</button>
						))}
					</div>
				</div>
			</div>
		</div>
	);
}

export function Features() {
	return (
		<section className="wrap features" id="features">
			<Downloads />
			<Mods />
			<Versions />
		</section>
	);
}
