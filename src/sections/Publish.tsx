import { LINKS } from "../links";
import { Reveal } from "../scroll/Reveal";
import { Code } from "./Code";

const EXAMPLES = [
	{
		title: "Bring back an old build",
		text: "Name three numbers, and players get exactly that version from Steam.",
		code: `{
  "type": "download",
  "source": "steam",
  "appId": 480,
  "depotId": 481,
  "manifestId": "3183503801510301321"
}`,
	},
	{
		title: "Point a game at your server",
		text: "Set the address in its config, so nobody has to edit files by hand.",
		code: `{
  "type": "patch",
  "kind": "ini",
  "file": "config/network.ini",
  "set": [{
    "path": ["Server", "Host"],
    "value": "play.example.com"
  }]
}`,
	},
	{
		title: "Ship a mod with your game",
		text: "Turned on from the start, and checked again before each launch.",
		code: `{
  "id": "anticheat",
  "name": "Anti-cheat",
  "default": true,
  "when": "launch",
  "tasks": [{
    "type": "download",
    "source": "https",
    "url": "https://example.com/ac.dll",
    "path": "plugins/"
  }]
}`,
	},
];

export function Publish() {
	return (
		<section className="wrap publish" id="publish">
			<Reveal className="intro">
				<h2>Give your players a launcher</h2>
				<p>
					You might keep an old game alive, make mods or run a private server.
					Write one file, put it online and share a link. There's no server
					software to run and no approval to wait for.
				</p>
			</Reveal>
			<div className="columns">
				{EXAMPLES.map(({ title, text, code }, i) => (
					<Reveal key={title} className="example" order={i}>
						<h3>{title}</h3>
						<p>{text}</p>
						<pre>
							<Code>{code}</Code>
						</pre>
					</Reveal>
				))}
			</div>
			<div className="pair">
				<Reveal>
					<h3>Then share it with a link</h3>
					<p>
						Put it on your website or in a chat. It opens LaunchLeg and offers
						to add your registry.
					</p>
					<p className="link">
						launchleg://registries/add?url=https%3A%2F%2Fexample.com%2Fregistry.json
					</p>
					<a href={LINKS.firstRegistry}>Write your first registry</a>
				</Reveal>
				<Reveal order={1}>
					<h3>Or make the whole launcher yours</h3>
					<p>
						Build it with your own name, logo, colours and installer, and your
						games already inside. It takes one settings file and no changes to
						the code.
					</p>
					<a href={LINKS.branding}>Put your own name on it</a>
				</Reveal>
			</div>
		</section>
	);
}
