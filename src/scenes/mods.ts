import { type Block, fitBox, Scene } from "../iso/scene";

/* Where a mod waits, next to the game, and where it is out of the stack's way */
const OUTSIDE = 3;
const CLEAR = 2;

interface Mod {
	block: Block;
	on: boolean;
	slot: number;
}

/**
 * A game with its mods stacked on it, and the bright block riding on top. The
 * stack opens before a mod slides in, and closes once one is out, so blocks
 * never pass through each other.
 */
export function createModsScene(
	canvas: HTMLCanvasElement,
	game: string,
	names: string[],
) {
	const scene = new Scene(canvas, fitBox(3, 3, 5.2, 0.34));
	for (let x = 0; x < 3; x++) {
		for (let y = 0; y < 3; y++) scene.add({ x, y, z: 0 });
	}
	scene.add({ x: 1, y: 1, z: 1, label: game });
	const mods: Mod[] = names.map((label) => ({
		block: scene.add({ x: OUTSIDE, y: 1, z: 2, show: 0, label }),
		on: false,
		slot: 2,
	}));
	const logo = scene.add({ x: 1, y: 1, z: 2, logo: true });
	let first = true;

	const inside = ({ block }: Mod) => block.x.value < CLEAR;

	function arrange() {
		/* A mod on its way out keeps its place until it is clear */
		const column = mods.filter((mod) => mod.on || inside(mod));
		for (const [i, mod] of column.entries()) {
			mod.slot = 2 + i;
			mod.block.z.target = mod.slot;
			if (!inside(mod) && mod.block.show.value < 0.05) {
				mod.block.z.set(mod.slot);
			}
		}
		logo.z.target = 2 + column.length;

		for (const mod of mods) {
			const above = [
				logo,
				...column
					.filter((other) => other.slot > mod.slot && inside(other))
					.map(({ block }) => block),
			];
			const open = above.every(({ z }) => z.value > mod.slot + 0.96);
			const enters = mod.on && (inside(mod) || open);
			mod.block.x.target = enters ? 1 : OUTSIDE;
			mod.block.show.target = enters ? 1 : 0;
		}
	}
	scene.onStep = arrange;

	return {
		dispose: () => scene.dispose(),
		/** Turns each mod on or off. */
		sync(on: boolean[]) {
			for (const [i, mod] of mods.entries()) {
				mod.on = on[i];
				if (first && mod.on) {
					mod.block.x.set(1);
					mod.block.show.set(1);
				}
			}
			arrange();
			if (first) {
				for (const { block } of mods) block.z.set(block.z.target);
				logo.z.set(logo.z.target);
			}
			first = false;
			scene.wake();
			scene.draw();
		},
	};
}
