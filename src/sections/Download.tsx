import { LINKS } from "../links";

export function Download() {
	return (
		<section className="wrap download" id="download">
			<h2>Download LaunchLeg</h2>
			<p>
				The Windows installer and the Linux packages (.deb, .rpm, .pkg.tar.zst
				and .AppImage) are all on GitHub.
			</p>
			<a className="button primary large" href={LINKS.releases}>
				Get it from GitHub
			</a>
			<p className="note">
				New to it? <a href={LINKS.gettingStarted}>Getting started</a> goes from
				an empty launcher to a running game.
			</p>
		</section>
	);
}
