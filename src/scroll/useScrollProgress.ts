import { type RefObject, useEffect, useEffectEvent } from "react";
import { isStill } from "../iso/scene";

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/** Calls `run` on every scroll and resize, at most once a frame. */
export function useScroll(run: () => void) {
	const latest = useEffectEvent(run);
	useEffect(() => {
		let frame = 0;
		const ask = () => {
			frame ||= requestAnimationFrame(() => {
				frame = 0;
				latest();
			});
		};
		latest();
		addEventListener("scroll", ask, { passive: true });
		addEventListener("resize", ask);
		return () => {
			cancelAnimationFrame(frame);
			removeEventListener("scroll", ask);
			removeEventListener("resize", ask);
		};
	}, []);
}

/**
 * How far the page has scrolled past a pinned part: 0 when it sticks to the
 * screen, 1 when it lets go. The part is the first sticky [data-pin] in
 * `track`, and its parent's height sets how long it stays. Visitors who asked
 * for less motion get the end right away.
 */
export function useScrollProgress(
	track: RefObject<HTMLElement | null>,
	run: (progress: number) => void,
) {
	useScroll(() => {
		if (isStill()) {
			run(1);
			return;
		}
		const pins = track.current?.querySelectorAll<HTMLElement>("[data-pin]");
		for (const pin of pins ?? []) {
			const { position, top } = getComputedStyle(pin);
			if (position !== "sticky" || !pin.parentElement) continue;
			const room = pin.parentElement.getBoundingClientRect();
			const travel = room.height - pin.offsetHeight;
			run(clamp((Number.parseFloat(top) - room.top) / Math.max(travel, 1)));
			return;
		}
	});
}
