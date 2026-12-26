import {
	RiAddBoxLine,
	RiDeviceLine,
	RiDiscordLine,
	RiFolderTransferLine,
	RiGamepadLine,
	RiPaletteLine,
	RiSave3Line,
	RiTerminalBoxLine,
	RiTimeLine,
	RiToolsLine,
	RiTranslate2,
	RiWindowsLine,
} from "@remixicon/react";
import { Reveal } from "../scroll/Reveal";

const ITEMS = [
	{
		icon: RiSave3Line,
		name: "Save backups",
		text: "Made before every update, repair and uninstall. Restore one with a click.",
	},
	{
		icon: RiWindowsLine,
		name: "Windows games on Linux",
		text: "Run through Proton, with a build you can pick for each game.",
	},
	{
		icon: RiAddBoxLine,
		name: "Games you already have",
		text: "Add any game from your computer. Its files are never touched.",
	},
	{
		icon: RiToolsLine,
		name: "Emulators",
		text: "A registry can bring one along. It installs once and opens all its games.",
	},
	{
		icon: RiTimeLine,
		name: "Play time",
		text: "Counted for each version, with a chart of the last 30 days.",
	},
	{
		icon: RiGamepadLine,
		name: "Controllers",
		text: "Get around the whole launcher from the couch or on a Steam Deck.",
	},
	{
		icon: RiFolderTransferLine,
		name: "Moving games",
		text: "Take them to another drive with their saves, mods and shortcuts.",
	},
	{
		icon: RiDeviceLine,
		name: "Shortcuts",
		text: "On the desktop, in the Start menu, or in your Steam library.",
	},
	{
		icon: RiTerminalBoxLine,
		name: "Launch options",
		text: "Arguments and variables for each game, saved as presets.",
	},
	{
		icon: RiPaletteLine,
		name: "Themes",
		text: "Change colours, fonts and corners with one CSS file.",
	},
	{
		icon: RiDiscordLine,
		name: "Discord activity",
		text: "Shows friends what you're playing, if you want it to.",
	},
	{
		icon: RiTranslate2,
		name: "Four languages",
		text: "English, Italian, Polish and Russian.",
	},
];

export function More() {
	return (
		<section className="band">
			<div className="wrap more">
				<Reveal>
					<h2>The rest of what a launcher should do</h2>
				</Reveal>
				<dl>
					{ITEMS.map(({ icon: Icon, name, text }, i) => (
						<Reveal key={name} order={i % 4}>
							<dt>
								<Icon />
								{name}
							</dt>
							<dd>{text}</dd>
						</Reveal>
					))}
				</dl>
			</div>
		</section>
	);
}
