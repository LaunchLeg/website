import { fitBox, isStill, Scene } from "../iso/scene";

/** Versions as steps, newest highest, with the bright block on the picked one. */
export function createVersionsScene(
	canvas: HTMLCanvasElement,
	versions: string[],
) {
	const scene = new Scene(
		canvas,
		fitBox(versions.length, 1, versions.length + 2.4, 0.34),
	);
	const tops = versions.map((label, x) => {
		const top = versions.length - x - 1;
		for (let z = 0; z < top; z++) scene.add({ x, y: 0, z });
		return scene.add({ x, y: 0, z: top, label });
	});
	const logo = scene.add({ x: 0, y: 0, z: 0, logo: true });
	let picked = -1;

	function jump(index: number) {
		const top = tops[index];
		scene.hop(
			logo,
			{ x: index, y: 0, z: top.z.target + 1 },
			{
				height: 1.1,
				time: 0.42,
				land() {
					if (!isStill()) top.z.speed -= 2;
				},
			},
		);
	}

	return {
		dispose: () => scene.dispose(),
		sync(index: number) {
			if (picked < 0) {
				logo.x.set(index);
				logo.z.set(tops[index].z.target + 1);
			} else if (index !== picked) {
				jump(index);
			}
			picked = index;
			scene.wake();
			scene.draw();
		},
	};
}
