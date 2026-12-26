import { type Block, fitBox, isStill, Scene } from "../iso/scene";

const COLUMNS = 4;
const ROWS = 2;
/* High enough to leave the names around it readable */
const FLOAT = 2.6;

/** A platform with a named block for each game, and the bright one over the picked game. */
export function createRegistryScene(canvas: HTMLCanvasElement) {
	const scene = new Scene(canvas, fitBox(COLUMNS, ROWS, 5.2));
	for (let x = 0; x < COLUMNS; x++) {
		for (let y = 0; y < ROWS; y++) scene.add({ x, y, z: 0 });
	}
	const logo = scene.add({ x: 0, y: 0, z: FLOAT, logo: true });
	const games: Block[] = [];
	let first = true;
	let picked = 0;
	let base = 0;

	/* Along the back row first, so no game hides another */
	const cell = (index: number) => ({
		x: index % COLUMNS,
		y: Math.floor(index / COLUMNS),
	});

	function jump() {
		const game = games[picked];
		scene.hop(
			logo,
			{ ...cell(picked), z: base + FLOAT },
			{
				height: 0.5,
				time: 0.5,
				land() {
					if (game && !isStill()) game.z.speed -= 1.5;
				},
			},
		);
	}

	return {
		dispose: () => scene.dispose(),
		/** Shows these games; new ones rise out of the platform. */
		sync(names: string[], index: number) {
			for (const [i, name] of names.entries()) {
				if (games[i]) {
					games[i].label = name;
					continue;
				}
				const game = scene.add({
					...cell(i),
					z: first ? 1 : 0,
					show: first ? 1 : 0,
					label: name,
					face: "top",
				});
				game.show.target = 1;
				game.z.target = 1;
				games.push(game);
			}
			for (const game of games.splice(names.length)) {
				game.leaving = true;
				game.show.target = 0;
				game.z.target = 0;
			}
			for (const [i, game] of games.entries()) {
				game.lit.target = i === index ? 1 : 0;
			}

			const floor = games.length ? 1 : 0;
			const moved = index !== picked || floor !== base;
			picked = index;
			base = floor;
			if (first) {
				const { x, y } = cell(index);
				logo.x.set(x);
				logo.y.set(y);
				logo.z.set(base + FLOAT);
				first = false;
			} else if (moved) {
				jump();
			}
			scene.wake();
			scene.draw();
		},
	};
}
