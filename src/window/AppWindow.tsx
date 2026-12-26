import {
	RiAddLine,
	RiCompass3Line,
	RiDownload2Line,
	RiFolderOpenLine,
	RiGamepadLine,
	RiPlayFill,
	RiSearchLine,
	RiSettings3Line,
} from "@remixicon/react";
import type { ReactNode } from "react";
import logo from "../assets/logo.svg";
import { GAMES } from "../games";
import { Art } from "./Art";
import "./window.css";

const SCREENS = ["registry", "browse", "install", "library"] as const;
const [HARBOUR] = GAMES;
const SIZE = 3.4;

interface AppWindowProps {
	/** Which of the four steps it shows */
	step: number;
	/** How far the download in the third one is, 0 to 100 */
	percent: number;
}

/** The launcher's window, redrawn from its own pages (launcher/src/pages). */
export function AppWindow({ step, percent }: AppWindowProps) {
	const screen = SCREENS[step];
	return (
		<div className="app" aria-hidden="true">
			<div className="app-title">
				<span>LaunchLeg</span>
				<svg viewBox="0 0 60 10" aria-hidden="true">
					<path d="M0 5h10M25 .5h9v9h-9zM50 0l10 10M60 0L50 10" />
				</svg>
			</div>
			<div className="app-body">
				<Sidebar screen={screen} percent={percent} />
				<div className="app-main">
					<Screen on={screen === "browse" || screen === "registry"}>
						<Browse adding={screen === "registry"} />
					</Screen>
					<Screen on={screen === "install"}>
						<Instance percent={percent} />
					</Screen>
					<Screen on={screen === "library"}>
						<Library />
					</Screen>
				</div>
			</div>
		</div>
	);
}

const Screen = ({ on, children }: { on: boolean; children: ReactNode }) => (
	<div className="app-screen" data-on={on}>
		{children}
	</div>
);

function Sidebar({
	screen,
	percent,
}: {
	screen: (typeof SCREENS)[number];
	percent: number;
}) {
	const installing = screen === "install";
	const browsing = screen === "browse" || screen === "registry";
	/* The launcher starts out empty: its first game comes with the third step */
	const status = !installing
		? "Played just now"
		: percent < 100
			? `Downloading ${percent}%`
			: "Ready to play";
	return (
		<div className="app-side">
			<div className="app-brand">
				<img src={logo} alt="" />
				<RiSearchLine />
			</div>
			<div className="app-nav" data-on={screen === "library"}>
				<RiGamepadLine />
				Library
				{!browsing && <small>1</small>}
			</div>
			<div className="app-nav" data-on={browsing}>
				<RiCompass3Line />
				Browse
				{screen !== "registry" && <small>{GAMES.length}</small>}
			</div>
			{!browsing && (
				<>
					<p>Your apps</p>
					<div className="app-nav app-game" data-on={installing}>
						<Art game={HARBOUR.id} />
						<span>
							{HARBOUR.name}
							<small>{status}</small>
						</span>
					</div>
				</>
			)}
			<div className="app-foot">
				<div className="app-nav">
					<RiDownload2Line />
					Downloads
					{installing && percent < 100 && <small>{percent}%</small>}
				</div>
				<div className="app-nav">
					<RiSettings3Line />
					Settings
				</div>
			</div>
		</div>
	);
}

function Browse({ adding }: { adding: boolean }) {
	return (
		<>
			<div className="app-head">
				<strong>Browse</strong>
				<span className="app-field">
					<RiSearchLine />
					Search games
				</span>
			</div>
			<div className="app-grid app-listed" data-on={!adding}>
				{GAMES.map((game, i) => (
					<div
						className="app-card"
						key={game.id}
						style={{ transitionDelay: adding ? "0ms" : `${150 + i * 45}ms` }}
					>
						<Art game={game.id} />
						<b>{game.name}</b>
						<small>Night Shift Games</small>
					</div>
				))}
			</div>
			<div className="app-shade" data-on={adding}>
				<div className="app-dialog">
					<strong>Add registry</strong>
					<span className="app-field">
						https://nightshift.example/games.json
					</span>
					<div className="app-found">
						<span className="app-stack">
							{GAMES.slice(0, 3).map((game) => (
								<Art game={game.id} key={game.id} />
							))}
						</span>
						<span>
							<b>Night Shift Games</b>
							<small>{GAMES.length} games. Old favourites, kept running.</small>
						</span>
					</div>
					<div className="app-row">
						<span className="app-button">Cancel</span>
						<span className="app-button" data-primary>
							<RiAddLine />
							Add registry
						</span>
					</div>
				</div>
			</div>
		</>
	);
}

function Instance({ percent }: { percent: number }) {
	const done = percent >= 100;
	return (
		<div className="app-instance">
			<Art game={HARBOUR.id} />
			<div className="app-dock">
				<strong>{HARBOUR.name}</strong>
				<p>Repair boats by day and find out who keeps sinking them at night.</p>
				<div className="app-facts">
					<span>
						<small>Version</small>2.0
					</span>
					<span>
						<small>Size</small>
						{SIZE} GB
					</span>
					<span>
						<small>Registry</small>Night Shift Games
					</span>
				</div>
				{done ? (
					<div className="app-row">
						<span className="app-button" data-primary>
							<RiPlayFill />
							Launch
						</span>
						<span className="app-button">
							<RiFolderOpenLine />
							Open folder
						</span>
					</div>
				) : (
					<div className="app-progress">
						<div>
							<b>Downloading</b>
							<code>data/town.pak</code>
							<em>{percent}%</em>
						</div>
						<i>
							<i style={{ transform: `scaleX(${percent / 100})` }} />
						</i>
						<div>
							<small>
								{((SIZE * percent) / 100).toFixed(1)} GB of {SIZE} GB
							</small>
							<span className="app-button">Pause</span>
						</div>
					</div>
				)}
			</div>
		</div>
	);
}

function Library() {
	return (
		<>
			<div className="app-head">
				<strong>Library</strong>
				<span className="app-field">
					<RiSearchLine />
					Search your library
				</span>
			</div>
			<div className="app-hero">
				<Art game={HARBOUR.id} />
				<div>
					<small>Continue playing</small>
					<strong>{HARBOUR.name}</strong>
					<small>Version 2.0</small>
				</div>
				<span className="app-button" data-primary>
					<RiPlayFill />
					Launch
				</span>
			</div>
			<p className="app-label">Installed</p>
			<div className="app-grid">
				<div className="app-card">
					<Art game={HARBOUR.id} />
					<b>{HARBOUR.name}</b>
					<small>Played just now</small>
				</div>
			</div>
		</>
	);
}
