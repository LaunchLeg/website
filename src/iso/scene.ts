/*
 * The block world: isometric cubes on a canvas, drawn with the exact shapes of
 * the logo (launcher/branding/launchleg/README.md). One unit is one block.
 * x runs down-right, y runs down-left, z runs up.
 */

export const HALF_WIDTH = 173.2;
export const HALF_HEIGHT = 100;
const EDGE = 200;

type Color = [number, number, number];
type Faces = [top: Color, left: Color, right: Color];

const NAVY: Color = [12, 20, 38];
const QUIET: Faces = [
	[47, 76, 130],
	[31, 54, 102],
	[24, 42, 82],
];
const LIT: Faces = [
	[58, 102, 189],
	[29, 56, 110],
	[23, 45, 90],
];
const LOGO: Faces = [
	[158, 195, 255],
	[59, 130, 246],
	[29, 91, 199],
];

/* Made on first use: Path2D doesn't exist where the page is prerendered */
function makeShapes() {
	return {
		outline: new Path2D("M0 -212 L173.2 -112 V100 L0 200 L-173.2 100 V-112 Z"),
		faces: [
			"M-19.1 -183 Q0 -194 19.1 -183 L133.4 -117 Q152.4 -106 133.4 -95 L19.1 -29 Q0 -18 -19.1 -29 L-133.4 -95 Q-152.4 -106 -133.4 -117 Z",
			"M-162.8 -66 Q-162.8 -88 -143.8 -77 L-29.4 -11 Q-10.4 0 -10.4 22 L-10.4 154 Q-10.4 176 -29.4 165 L-143.8 99 Q-162.8 88 -162.8 66 Z",
			"M10.4 22 Q10.4 0 29.4 -11 L143.8 -77 Q162.8 -88 162.8 -66 L162.8 66 Q162.8 88 143.8 99 L29.4 165 Q10.4 176 10.4 154 Z",
		].map((path) => new Path2D(path)),
		playGap: new Path2D(
			"M-57.8 -79 Q-57.8 -103 -36.8 -91.3 L106.6 -11.7 Q127.6 0 106.6 11.7 L-36.8 91.3 Q-57.8 103 -57.8 79 Z",
		),
		play: new Path2D(
			"M-41 -59 Q-41 -75 -27 -67.2 L80 -7.8 Q94 0 80 7.8 L-27 67.2 Q-41 75 -41 59 Z",
		),
	};
}
let shapes: ReturnType<typeof makeShapes> | undefined;

let motion: MediaQueryList | undefined;
/** Whether the visitor asked for less motion. */
export function isStill() {
	motion ??= matchMedia("(prefers-reduced-motion: reduce)");
	return motion.matches;
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const mix = (a: Color, b: Color, t: number): Color => [
	Math.round(lerp(a[0], b[0], t)),
	Math.round(lerp(a[1], b[1], t)),
	Math.round(lerp(a[2], b[2], t)),
];
const rgb = (color: Color) => `rgb(${color.join(" ")})`;
const clamp = (value: number) => Math.min(1, Math.max(0, value));

class Spring {
	value: number;
	target: number;
	speed = 0;

	constructor(
		value: number,
		private readonly stiffness = 190,
		private readonly damping = 21,
	) {
		this.value = value;
		this.target = value;
	}

	set(value: number) {
		this.value = value;
		this.target = value;
		this.speed = 0;
	}

	get resting() {
		return (
			Math.abs(this.speed) < 0.004 &&
			Math.abs(this.target - this.value) < 0.0015
		);
	}

	step(dt: number) {
		if (isStill() || this.resting) {
			this.value = this.target;
			this.speed = 0;
			return;
		}
		this.speed +=
			((this.target - this.value) * this.stiffness -
				this.speed * this.damping) *
			dt;
		this.value += this.speed * dt;
	}
}

export interface Point {
	x: number;
	y: number;
	z: number;
}

interface BlockOptions extends Point {
	show?: number;
	lit?: number;
	logo?: boolean;
	label?: string;
	/** The face the label is painted on */
	face?: "left" | "top";
}

interface HopOptions {
	height?: number;
	time?: number;
	land?: () => void;
}

export class Block {
	readonly x: Spring;
	readonly y: Spring;
	readonly z: Spring;
	readonly show: Spring;
	readonly lit: Spring;
	readonly logo: boolean;
	readonly face: "left" | "top";
	label: string;
	/** 0 is a full colour, 1 is the background's navy */
	fade = 0;
	/** Removed from the scene once it can't be seen */
	leaving = false;
	hop:
		| {
				from: Point;
				to: Point;
				height: number;
				time: number;
				start: number;
				land?: () => void;
		  }
		| undefined;

	constructor(options: BlockOptions) {
		this.x = new Spring(options.x, 190, 24);
		this.y = new Spring(options.y, 190, 24);
		this.z = new Spring(options.z);
		this.show = new Spring(options.show ?? 1, 160, 25);
		this.lit = new Spring(options.lit ?? 0, 160, 25);
		this.logo = options.logo ?? false;
		this.label = options.label ?? "";
		this.face = options.face ?? "left";
	}

	get resting() {
		return (
			!this.hop &&
			this.x.resting &&
			this.y.resting &&
			this.z.resting &&
			this.show.resting &&
			this.lit.resting
		);
	}
}

interface Timer {
	at: number;
	run: () => void;
}

/** How large the blocks are, and where the block 0,0,0 goes. */
export interface Fit {
	scale: number;
	left: number;
	top: number;
}

export class Scene {
	blocks: Block[] = [];
	/** Seconds this scene has been moving; it stops off screen and at rest */
	clock = 0;
	width = 0;
	height = 0;
	scale = 1;
	left = 0;
	top = 0;
	onResize?: () => void;
	onVisible?: () => void;
	/** Runs after each small step of the movement */
	onStep?: () => void;

	private readonly ctx: CanvasRenderingContext2D;
	private readonly ending = new AbortController();
	private timers: Timer[] = [];
	private ratio = 1;
	private frame = 0;
	private last = 0;
	private visible = false;

	constructor(
		readonly canvas: HTMLCanvasElement,
		private readonly fit: (width: number, height: number) => Fit,
	) {
		shapes ??= makeShapes();
		const ctx = canvas.getContext("2d");
		if (!ctx) throw new Error("This browser can't draw on a canvas");
		this.ctx = ctx;

		const resizes = new ResizeObserver(() => this.resize());
		resizes.observe(canvas);
		const views = new IntersectionObserver(
			([entry]) => {
				this.visible = entry.isIntersecting;
				if (!this.visible) return;
				this.onVisible?.();
				this.wake();
			},
			{ threshold: 0.15 },
		);
		views.observe(canvas);
		this.ending.signal.addEventListener("abort", () => {
			resizes.disconnect();
			views.disconnect();
			cancelAnimationFrame(this.frame);
			this.visible = false;
		});

		/* A canvas doesn't redraw by itself when the labels' font arrives */
		document.fonts.load("600 40px Roboto").then(() => this.draw());
	}

	/** Stops everything and lets go of the canvas. */
	dispose() {
		this.ending.abort();
	}

	listen<K extends keyof HTMLElementEventMap>(
		type: K,
		run: (event: HTMLElementEventMap[K]) => void,
	) {
		this.canvas.addEventListener(type, run, { signal: this.ending.signal });
	}

	add(options: BlockOptions) {
		const block = new Block(options);
		this.blocks.push(block);
		this.wake();
		return block;
	}

	/** Runs `run` after `delay` seconds of this scene's own time. */
	after(delay: number, run: () => void) {
		const timer = { at: this.clock + (isStill() ? 0 : delay), run };
		this.timers.push(timer);
		this.wake();
	}

	/** Jumps in an arc, from wherever the block is now. */
	hop(
		block: Block,
		to: Point,
		{ height = 1.4, time = 0.5, land }: HopOptions = {},
	) {
		block.hop = {
			from: { x: block.x.value, y: block.y.value, z: block.z.value },
			to,
			height,
			time: isStill() ? 0 : time,
			start: this.clock,
			land,
		};
		this.wake();
	}

	wake() {
		if (this.frame || !this.visible) return;
		this.last = performance.now();
		this.frame = requestAnimationFrame(this.tick);
	}

	/** The canvas position of a block's middle, in CSS pixels. */
	place(x: number, y: number, z: number): [number, number] {
		return [
			this.left + (x - y) * HALF_WIDTH * this.scale,
			this.top + ((x + y) * HALF_HEIGHT - z * EDGE) * this.scale,
		];
	}

	draw() {
		const { ctx } = this;
		if (!this.width || !shapes) return;
		ctx.setTransform(1, 0, 0, 1, 0, 0);
		ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
		const reach = 230 * this.scale;
		const size = this.scale * this.ratio;
		for (const block of this.sorted()) {
			const show = clamp(block.show.value);
			const [x, y] = this.place(block.x.value, block.y.value, block.z.value);
			if (x < -reach || x > this.width + reach) continue;
			if (y < -reach || y > this.height + reach) continue;

			ctx.setTransform(size, 0, 0, size, x * this.ratio, y * this.ratio);
			ctx.globalAlpha = show;
			ctx.fillStyle = rgb(NAVY);
			ctx.fill(shapes.outline);
			const lit = clamp(block.lit.value);
			for (const [i, face] of shapes.faces.entries()) {
				const base = block.logo ? LOGO[i] : mix(QUIET[i], LIT[i], lit);
				ctx.fillStyle = rgb(mix(base, NAVY, block.fade));
				ctx.fill(face);
			}
			if (block.logo) {
				ctx.fillStyle = rgb(NAVY);
				ctx.fill(shapes.playGap);
				ctx.fillStyle = "#fff";
				ctx.fill(shapes.play);
			} else if (block.label) {
				this.write(block);
			}
		}
		ctx.globalAlpha = 1;
	}

	private resize() {
		const { clientWidth, clientHeight } = this.canvas;
		if (!clientWidth || !clientHeight) return;
		this.width = clientWidth;
		this.height = clientHeight;
		this.ratio = Math.min(devicePixelRatio || 1, 2);
		this.canvas.width = Math.round(clientWidth * this.ratio);
		this.canvas.height = Math.round(clientHeight * this.ratio);
		Object.assign(this, this.fit(clientWidth, clientHeight));
		this.onResize?.();
		this.draw();
	}

	private readonly tick = (now: number) => {
		this.frame = 0;
		let left = Math.min((now - this.last) / 1000, 0.05);
		this.last = now;
		while (left > 0) {
			const dt = Math.min(left, 1 / 120);
			left -= dt;
			this.step(dt);
		}
		this.draw();
		const busy =
			this.timers.length > 0 || this.blocks.some((block) => !block.resting);
		if (busy && this.visible && !this.frame) {
			this.frame = requestAnimationFrame(this.tick);
		}
	};

	private step(dt: number) {
		this.clock += dt;
		const due = this.timers.filter((timer) => timer.at <= this.clock);
		if (due.length) {
			this.timers = this.timers.filter((timer) => timer.at > this.clock);
			for (const timer of due) timer.run();
		}
		for (const block of this.blocks) {
			if (block.hop) {
				this.fly(block, block.hop);
			} else {
				block.x.step(dt);
				block.y.step(dt);
				block.z.step(dt);
			}
			block.show.step(dt);
			block.lit.step(dt);
		}
		this.onStep?.();
		this.blocks = this.blocks.filter(
			(block) => !block.leaving || block.show.value > 0.02,
		);
	}

	private fly(block: Block, hop: NonNullable<Block["hop"]>) {
		const t = hop.time ? Math.min((this.clock - hop.start) / hop.time, 1) : 1;
		const eased = t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2;
		block.x.set(lerp(hop.from.x, hop.to.x, eased));
		block.y.set(lerp(hop.from.y, hop.to.y, eased));
		block.z.set(
			lerp(hop.from.z, hop.to.z, eased) + hop.height * 4 * t * (1 - t),
		);
		if (t === 1) {
			block.hop = undefined;
			hop.land?.();
		}
	}

	/**
	 * Back to front. Blocks also move between places, so a single depth number
	 * isn't enough: each pair that overlaps on screen is compared by the axis
	 * that keeps the two apart.
	 */
	private sorted() {
		const items = this.blocks
			.filter(({ show, fade }) => show.value >= 0.01 && fade <= 0.98)
			.map((block) => ({
				block,
				x: block.x.value,
				y: block.y.value,
				z: block.z.value,
				behind: [] as number[],
				done: false,
			}))
			.sort((a, b) => a.x + a.y + a.z - (b.x + b.y + b.z));
		for (let i = 0; i < items.length; i++) {
			for (let j = i + 1; j < items.length; j++) {
				const x = items[j].x - items[i].x;
				const y = items[j].y - items[i].y;
				const across = Math.abs(x - y);
				if (across > 1.98) continue;
				const z = items[j].z - items[i].z;
				if (Math.abs((x + y) / 2 - z) > 1.98 - across / 2) continue;
				let apart = x;
				if (Math.abs(y) > Math.abs(apart)) apart = y;
				if (Math.abs(z) > Math.abs(apart)) apart = z;
				if (apart < 0) items[i].behind.push(j);
				else items[j].behind.push(i);
			}
		}
		const order: Block[] = [];
		const visit = (item: (typeof items)[number]) => {
			if (item.done) return;
			item.done = true;
			for (const other of item.behind) visit(items[other]);
			order.push(item.block);
		};
		for (const item of items) visit(item);
		return order;
	}

	/** Letters lying on a face of the block, as if painted on it. */
	private write(block: Block) {
		const { ctx } = this;
		const across = HALF_WIDTH / EDGE;
		const onTop = block.face === "top";
		if (onTop) ctx.transform(across, 0.5, -across, 0.5, 0, -106);
		else ctx.transform(across, 0.5, 0, 1, -86.6, 44);
		const lines = split(block.label);
		ctx.font = "600 100px Roboto, sans-serif";
		const widest = Math.max(
			...lines.map((line) => ctx.measureText(line).width),
		);
		const size = Math.min(onTop ? 40 : 46, (100 * 146) / widest);
		ctx.font = `600 ${size}px Roboto, sans-serif`;
		ctx.fillStyle = "#eef1f8";
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		for (const [i, line] of lines.entries()) {
			const down = (i - (lines.length - 1) / 2) * size * 1.1 + size * 0.05;
			ctx.fillText(line, 0, down);
		}
	}
}

/** Up to three lines: one for each word, or two halves of a longer name. */
function split(text: string) {
	const words = text.trim().split(/\s+/);
	if (words.length <= 3) return words;
	const middle = Math.ceil(words.length / 2);
	return [words.slice(0, middle).join(" "), words.slice(middle).join(" ")];
}

/** Centres a box of blocks, `x` by `y` by `z`, in the canvas. */
export const fitBox =
	(x: number, y: number, z: number, largest = 0.42) =>
	(width: number, height: number): Fit => {
		const wide = (x + y) * HALF_WIDTH;
		const tall = (x + y) * HALF_HEIGHT + z * EDGE;
		const scale = Math.min((width - 8) / wide, (height - 8) / tall, largest);
		return {
			scale,
			left: width / 2 + ((y - x) / 2) * HALF_WIDTH * scale,
			top: (height - tall * scale) / 2 + z * EDGE * scale,
		};
	};
