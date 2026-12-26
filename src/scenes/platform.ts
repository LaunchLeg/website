import {
	type Block,
	HALF_HEIGHT,
	HALF_WIDTH,
	isStill,
	Scene,
} from "../iso/scene";

const LAST_ROW = 2;
const FIRST_COLUMN = -1;
const REACH = 13;
/* How far the bright block floats over the place it left, as in the brand art */
const FLOAT = 2;

interface Tile {
	block: Block;
	x: number;
	y: number;
}

/** The platform at the top of the page. The bright block goes where you click. */
export function createPlatform(canvas: HTMLCanvasElement) {
	const scene = new Scene(canvas, (width, height) => {
		const narrow = width < 860;
		const half = narrow
			? Math.min(width * 0.13, 74)
			: Math.min(width * 0.066, 104);
		return {
			scale: half / HALF_WIDTH,
			left: width * (narrow ? 0.56 : 0.73),
			top: narrow ? height - half * 3.1 : height * 0.56,
		};
	});

	const tiles = new Map<string, Tile>();
	const add = (x: number, y: number) => {
		const tile = { block: scene.add({ x, y, z: -0.9, show: 0 }), x, y };
		tiles.set(`${x},${y}`, tile);
		return tile;
	};
	let home = add(0, 0);
	let raised = 0;
	for (let x = FIRST_COLUMN; x <= REACH; x++) {
		for (let y = -REACH; y <= LAST_ROW; y++) {
			if (x || y) add(x, y);
		}
	}
	const logo = scene.add({ x: 0, y: 0, z: FLOAT + 1, show: 0, logo: true });

	/* Blocks go quiet with distance, and towards the edges of the picture */
	scene.onResize = () => {
		for (const { block, x, y } of tiles.values()) {
			const [, top] = scene.place(x, y, 0);
			const far = (Math.hypot(x, y) - 2) / 11;
			const below = scene.height - scene.top;
			const low = (top - scene.top - below * 0.41) / (below * 0.32);
			const high = (scene.height * 0.2 - top) / (scene.height * 0.2);
			block.fade = Math.min(1, Math.max(0, far, low, high));
		}
	};

	/* A bump that travels outwards from a landing */
	function ripple(from: Tile, strength: number) {
		if (isStill()) return;
		for (const { block, x, y } of tiles.values()) {
			const distance = Math.hypot(x - from.x, y - from.y);
			if (distance > 6) continue;
			scene.after(distance * 0.05, () => {
				block.z.speed -= strength / (1 + distance * 0.9);
			});
		}
	}

	let entered = false;
	scene.onVisible = () => {
		if (entered) return;
		entered = true;
		for (const { block, x, y } of tiles.values()) {
			scene.after(0.05 + Math.hypot(x, y) * 0.045, () => {
				block.show.target = 1;
				block.z.target = 0;
			});
		}
		/* The bright block comes down over the floor, never through it */
		scene.after(0.35, () => {
			logo.show.target = 1;
			logo.z.target = FLOAT + raised;
			home.block.lit.target = 1;
			ripple(home, 2.2);
		});
	};

	/* The place on the floor under a pointer, in blocks */
	const under = (event: MouseEvent) => {
		const box = canvas.getBoundingClientRect();
		const across =
			(event.clientX - box.left - scene.left) / scene.scale / HALF_WIDTH;
		const down =
			((event.clientY - box.top - scene.top) / scene.scale + 106) / HALF_HEIGHT;
		const x = (down + across) / 2;
		const y = (down - across) / 2;
		const tile = tiles.get(`${Math.round(x)},${Math.round(y)}`);
		return { x, y, tile: tile && tile.block.fade < 0.85 ? tile : undefined };
	};

	scene.listen("pointermove", (event) => {
		const { x, y, tile } = under(event);
		canvas.style.cursor = tile ? "pointer" : "";
		if (event.pointerType !== "mouse" || isStill() || scene.clock < 1.2) return;
		for (const other of tiles.values()) {
			const distance = (other.x - x) ** 2 + (other.y - y) ** 2;
			other.block.z.target =
				tile && distance < 12 ? 0.42 * Math.exp(-distance / 1.6) : 0;
		}
		scene.wake();
	});
	scene.listen("pointerleave", () => {
		if (scene.clock < 1.2) return;
		for (const { block } of tiles.values()) block.z.target = 0;
		scene.wake();
	});

	scene.listen("click", (event) => {
		const { tile } = under(event);
		if (!tile || scene.clock < 1) return;
		home.block.lit.target = 0;
		home = tile;
		tile.block.lit.target = 1;
		const { x, y } = tile;
		const distance = Math.hypot(logo.x.value - x, logo.y.value - y);
		scene.hop(
			logo,
			{ x, y, z: 1 },
			{
				height: 1.6 + distance * 0.12,
				time: 0.42 + distance * 0.035,
				land() {
					logo.z.target = FLOAT + raised;
					ripple(tile, 4.5);
				},
			},
		);
	});

	return {
		dispose: () => scene.dispose(),
		/** Raises the bright block this much higher, as the page scrolls away. */
		raise(by: number) {
			raised = by;
			if (logo.hop || !home.block.lit.target) return;
			logo.z.target = FLOAT + raised;
			scene.wake();
		},
	};
}
