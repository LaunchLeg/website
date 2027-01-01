/*
 * The page behind the links players share: /open#apps/<game>?registry=<address>.
 * It opens the same link in the launcher. What is shared stays in the fragment,
 * which browsers don't send to the server.
 */
import "@fontsource/roboto/latin-400.css";
import "@fontsource/roboto/latin-500.css";
import "@fontsource/roboto/latin-600.css";
import "./style.css";

/* A game or one of its versions, never a launch or anything else a link can do */
const SHARED =
	/^apps\/[^/?#\s]+(?:\/instances\/[^/?#\s]+)?(?:\?registry=[^&#\s]+)?$/;

const find = (id: string) => {
	const element = document.getElementById(id);
	if (!element) throw new Error(`open.html has no #${id}`);
	return element;
};

const show = () => {
	const shared = window.location.hash.slice(1);
	const valid = SHARED.test(shared);
	const open = find("open");
	open.hidden = !valid;
	find("note").hidden = !valid;
	if (!valid) {
		find("title").textContent = "This link doesn't work";
		find("text").textContent =
			"It doesn't lead to a game. It may have been cut off: ask for it again.";
		return;
	}
	const link = `launchleg://${shared}`;
	open.setAttribute("href", link);
	/* In a frame, so a browser without the launcher doesn't leave this page */
	const frame = document.createElement("iframe");
	frame.hidden = true;
	frame.src = link;
	document.body.append(frame);
};

show();
/* Another link pasted over this one only changes the fragment */
window.addEventListener("hashchange", () => window.location.reload());
