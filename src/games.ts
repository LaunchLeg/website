/** Made-up games for the pictures of the launcher. */
export const GAMES = [
	{ id: "harbour", name: "Old Harbour" },
	{ id: "moth", name: "Moth Racer" },
	{ id: "mail", name: "Night Mail" },
	{ id: "salt", name: "Salt Road" },
	{ id: "lantern", name: "Lantern" },
	{ id: "freeze", name: "Deep Freeze" },
	{ id: "orbit", name: "Low Orbit" },
	{ id: "rust", name: "Rust Valley" },
] as const;

export type GameId = (typeof GAMES)[number]["id"];
