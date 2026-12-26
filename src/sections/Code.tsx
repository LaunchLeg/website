import type { ReactNode } from "react";

/** JSON with property names in <b> and other strings in <i>; style.css colours them. */
export function Code({ children: text }: { children: string }) {
	const parts: ReactNode[] = [];
	let end = 0;
	for (const match of text.matchAll(/("(?:[^"\\\n]|\\.)*")(?=(\s*:)?)/g)) {
		const Tag = match[2] ? "b" : "i";
		parts.push(
			text.slice(end, match.index),
			<Tag key={match.index}>{match[1]}</Tag>,
		);
		end = match.index + match[1].length;
	}
	return (
		<code>
			{parts}
			{text.slice(end)}
		</code>
	);
}
