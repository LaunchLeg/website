import { LINKS } from "../links";
import { Reveal } from "../scroll/Reveal";

const QUESTIONS = [
	{
		question: "Does it come with any games?",
		answer:
			"No. It starts empty, and the games come from the registries you add. You can also add games that are already on your computer.",
	},
	{
		question: "Is it safe to add a registry?",
		answer:
			"Only add ones you trust, because a registry decides what gets downloaded. LaunchLeg keeps every file inside the game's folder and asks before it runs a script or a program.",
	},
	{
		question: "Do I need a Steam account?",
		answer:
			"Only for games that come straight from Steam, and then it has to be an account that owns the game. The sign-in is kept in your system's password store.",
	},
	{
		question: "What do you know about me?",
		answer:
			"LaunchLeg has no accounts. Your library and play time stay on your computer. The servers you download from see your IP address, as any website does.",
	},
	{
		question: "What if a registry disappears?",
		answer:
			"The games you installed from it stay in your library. You can still play, move and uninstall them, but they get no more updates.",
	},
	{
		question: "Does it work on a Steam Deck?",
		answer:
			"Yes. Use the AppImage and add it to Steam as a non-Steam game with a gamepad layout.",
	},
];

export function Questions() {
	return (
		<section className="wrap questions" id="questions">
			<Reveal>
				<h2>Questions people ask first</h2>
				<p>
					Something else? <a href={LINKS.docs}>The docs</a> cover every screen,
					and <a href={LINKS.troubleshooting}>Troubleshooting</a> lists the
					messages you might see.
				</p>
			</Reveal>
			<div>
				{QUESTIONS.map(({ question, answer }, i) => (
					<details key={question} name="questions" open={i === 0}>
						<summary>{question}</summary>
						<p>{answer}</p>
					</details>
				))}
			</div>
		</section>
	);
}
