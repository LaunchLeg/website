import { useEffect, useRef } from "react";

/**
 * Runs a block scene on a canvas for as long as the component is mounted.
 * `create` has to be stable: a new one starts the scene over. Effects declared
 * after this hook find the scene in `scene.current`.
 */
export function useScene<T extends { dispose: () => void }>(
	create: (canvas: HTMLCanvasElement) => T,
) {
	const canvas = useRef<HTMLCanvasElement>(null);
	const scene = useRef<T>(null);
	useEffect(() => {
		if (!canvas.current) return;
		const made = create(canvas.current);
		scene.current = made;
		return () => {
			made.dispose();
			scene.current = null;
		};
	}, [create]);
	return { canvas, scene };
}
