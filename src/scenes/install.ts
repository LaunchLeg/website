import { type Block, fitBox, Scene } from "../iso/scene";

const SIDE = 3;
export const FILES = SIDE ** 3;

/** A game built out of one block for each file, a layer for each step. */
export function createInstallScene(canvas: HTMLCanvasElement) {
	const scene = new Scene(canvas, fitBox(SIDE, SIDE, 4.2, 0.5));

	/* Bottom layer first, each in a mixed but fixed order; the bright block is last */
	const slots = Array.from({ length: FILES }, (_, i) => {
		const z = Math.floor(i / SIDE ** 2);
		const logo = i === FILES - 1;
		return {
			x: i % SIDE,
			y: Math.floor(i / SIDE) % SIDE,
			z,
			logo,
			order: logo ? FILES * 10 : z * 10 + ((i * 7 + 3) % 9),
			block: undefined as Block | undefined,
		};
	}).sort((a, b) => a.order - b.order);
	let first = true;

	return {
		dispose: () => scene.dispose(),
		/** Has this many files in place; the others drop in or lift off. */
		sync(files: number) {
			let dropping = 0;
			for (const [i, slot] of slots.entries()) {
				if (i < files && !slot.block) {
					const { x, y, z, logo } = slot;
					slot.block = scene.add({
						x,
						y,
						z: first ? z : z + 1.6 + dropping * 0.3,
						show: first ? 1 : 0,
						logo,
					});
					slot.block.z.target = z;
					slot.block.show.target = 1;
					dropping++;
				} else if (i >= files && slot.block) {
					slot.block.leaving = true;
					slot.block.show.target = 0;
					slot.block.z.target = slot.z + 1.6;
					slot.block = undefined;
				}
			}
			first = false;
			scene.wake();
			scene.draw();
		},
	};
}
