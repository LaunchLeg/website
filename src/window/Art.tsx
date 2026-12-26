import type { ReactNode } from "react";
import type { GameId } from "../games";

/* Flat scenes, drawn in the shape of the launcher's game cards */
const SCENES: Record<GameId, ReactNode> = {
	harbour: (
		<>
			<path fill="#f0a27f" d="M0 0h467v181H0z" />
			<path fill="#f6bd93" d="M0 52h467v60H0z" />
			<circle fill="#ffe9c4" cx="318" cy="92" r="30" />
			<path fill="#b8696b" d="M0 112l58-34 62 26 70-38 84 46z" />
			<path fill="#2c6675" d="M0 110h467v71H0z" />
			<path
				fill="#3f8290"
				d="M262 120h112v4H262zM280 132h76v4h-76zM296 144h44v4h-44z"
			/>
			<path fill="#1b3f4e" d="M0 104h210l26 77H0z" />
			<path fill="#f3e7d6" d="M168 36h20l6 70h-32z" />
			<path
				fill="#c14b43"
				d="M166 58h24l2 16h-28zM162 90h32l1 16h-34zM164 34l14-14 14 14z"
			/>
			<path
				fill="#e8c9a0"
				d="M22 78h34v28H22zM66 70h30v36H66zM106 82h36v24h-36z"
			/>
			<path
				fill="#8c3f42"
				d="M16 80l23-20 23 20zM60 72l21-18 21 18zM100 84l24-18 24 18z"
			/>
			<path
				fill="#5a2f3a"
				d="M34 90h10v16H34zM76 84h9v12h-9zM118 92h10v14h-10z"
			/>
			<path fill="#7a3a3c" d="M380 138h58l-10 16h-40z" />
			<path fill="#f3e7d6" d="M406 92l26 42h-26zM402 100v34h-18z" />
		</>
	),
	moth: (
		<>
			<path fill="#2b1746" d="M0 0h467v181H0z" />
			<path fill="#43205f" d="M0 60h467v50H0z" />
			<circle fill="#ffb65c" cx="234" cy="84" r="44" />
			<path fill="#2b1746" d="M180 84h108v4H180zM180 96h108v6H180z" />
			<path
				fill="#1a0d30"
				d="M0 108l44-30 52 24 40-20 60 26h74l54-32 48 24 40-22 55 30v73H0z"
			/>
			<path fill="#110822" d="M196 108h76l150 73H46z" />
			<path fill="#ff6f61" d="M196 108h4L66 181H46zM268 108h4l150 73h-20z" />
			<path
				fill="#ffd9a0"
				d="M232 112h4l1 10h-6zM230 130h8l2 16h-12zM226 154h16l4 27h-24z"
			/>
			<path fill="#36d1c4" d="M286 146l14-14h34l14 14v16h-62z" />
			<path
				fill="#0c0618"
				d="M298 144l8-8h22l8 8zM290 158h14v8h-14zM330 158h14v8h-14z"
			/>
		</>
	),
	mail: (
		<>
			<path fill="#141d3f" d="M0 0h467v181H0z" />
			<path fill="#1e2b58" d="M0 74h467v60H0z" />
			<circle fill="#e8edff" cx="80" cy="42" r="20" />
			<circle fill="#141d3f" cx="90" cy="36" r="18" />
			<path
				fill="#dfe6ff"
				d="M150 24h3v3h-3zM214 50h2v2h-2zM272 18h3v3h-3zM336 40h2v2h-2zM398 22h3v3h-3zM430 60h2v2h-2zM30 78h2v2h-2z"
			/>
			<path
				fill="#0f1732"
				d="M0 128l70-44 60 30 76-52 92 58 66-34 103 46v49H0z"
			/>
			<path fill="#080d1f" d="M0 144h467v37H0z" />
			<path fill="#3a2440" d="M0 138h467v5H0z" />
			<path
				fill="#b23a48"
				d="M96 98h86v38H96zM190 98h86v38h-86zM284 98h72v38h-72z"
			/>
			<path
				fill="#7d2836"
				d="M96 126h86v10H96zM190 126h86v10h-86zM284 126h92v10h-92z"
			/>
			<path
				fill="#ffd97a"
				d="M104 106h14v12h-14zM126 106h14v12h-14zM148 106h14v12h-14zM198 106h14v12h-14zM220 106h14v12h-14zM242 106h14v12h-14zM292 106h14v12h-14zM314 106h14v12h-14z"
			/>
			<path fill="#d24c59" d="M356 98h12l22 28v10h-34z" />
			<path fill="#ffe9ad" d="M390 126l77-16v40l-77-14z" />
		</>
	),
	salt: (
		<>
			<path fill="#7cc4c9" d="M0 0h467v181H0z" />
			<path fill="#a9dcd6" d="M0 58h467v50H0z" />
			<circle fill="#fff6d8" cx="370" cy="42" r="20" />
			<path
				fill="#d98f5c"
				d="M0 96l96-34h64l34 28 70-40h58l40 34 105-22v119H0z"
			/>
			<path
				fill="#bf7348"
				d="M0 112l96-50 20 0-30 50zM234 84l30-34h22l-24 44z"
			/>
			<path fill="#f1dfc0" d="M0 112h467v69H0z" />
			<path fill="#dcc59d" d="M210 112h30l60 69H120z" />
			<path fill="#7a4a35" d="M300 116h48v22h-48zM352 122h20v16h-20z" />
			<path fill="#f7efe0" d="M304 98h40v20h-40z" />
			<path
				fill="#3c2620"
				d="M306 134h12v10h-12zM332 134h12v10h-12zM358 134h11v10h-11z"
			/>
			<path
				fill="#4e7a4c"
				d="M58 96h10v50H58zM44 108h8v18h14v8H44zM74 102h8v24H66v-8h8z"
			/>
		</>
	),
	lantern: (
		<>
			<path fill="#0e2620" d="M0 0h467v181H0z" />
			<path fill="#173c31" d="M60 181V70l80-54 118-8 110 34 60 72v67z" />
			<path fill="#23594a" d="M110 181V92l62-46 88-4 78 30 40 58v51z" />
			<circle fill="#4d8a5c" cx="236" cy="116" r="56" />
			<circle fill="#a3c46a" cx="236" cy="116" r="36" />
			<path fill="#ffe28a" d="M224 98h24l5 36h-34z" />
			<path
				fill="#5c3b20"
				d="M222 92h28v7h-28zM216 134h40v7h-40zM233 78h6v14h-6z"
			/>
			<path
				fill="#091a16"
				d="M0 181v-46l50 16 60-10 70 22h110l66-24 60 14 51-20v48zM0 0h120L96 30 70 18 52 54 28 34 0 70zM310 0h157v66l-28-30-22 26-30-44-30 20z"
			/>
		</>
	),
	freeze: (
		<>
			<path fill="#bfe3f4" d="M0 0h467v181H0z" />
			<path fill="#dff3fb" d="M0 40h467v44H0z" />
			<path
				fill="#8fc3df"
				d="M0 116l76-74 48 40 54-60 84 78 52-46 60 40 40-32 53 44v75H0z"
			/>
			<path
				fill="#fff"
				d="M54 64l22-22 26 22-16-4-10 10-10-10zM150 54l28-32 34 32-20-6-12 12-14-10zM294 72l20-18 26 18-14-3-10 8z"
			/>
			<path fill="#4f8fb8" d="M0 128h467v53H0z" />
			<path fill="#3a7199" d="M0 150h467v31H0z" />
			<path
				fill="#eef9fe"
				d="M40 128h110l-16 14H60zM214 134h70l-12 10h-46zM340 126h96l-14 14h-64z"
			/>
			<path fill="#d9483b" d="M250 112h64l-10 20h-44z" />
			<path fill="#2b2f45" d="M268 96h26v16h-26zM278 80h6v16h-6z" />
		</>
	),
	orbit: (
		<>
			<path fill="#0a0a1e" d="M0 0h467v181H0z" />
			<path
				fill="#fff"
				d="M40 30h2v2h-2zM96 74h3v3h-3zM150 26h2v2h-2zM210 60h2v2h-2zM282 22h3v3h-3zM336 66h2v2h-2zM420 34h3v3h-3zM440 90h2v2h-2zM24 110h2v2h-2z"
			/>
			<circle fill="#2f55c8" cx="234" cy="330" r="220" />
			<path
				fill="#47b08a"
				d="M150 134l44-14 34 12-18 26-46 10zM262 122l50-2 40 26-30 22-40-14z"
			/>
			<circle fill="#e0a45e" cx="392" cy="48" r="18" />
			<path
				fill="#f3d6a2"
				d="M360 52c14 8 50 2 64-10l4 5c-14 14-56 22-72 10z"
			/>
			<path fill="#dfe4f2" d="M206 66h52v22h-52zM226 54h12v12h-12z" />
			<path fill="#5b7be0" d="M142 62h56v30h-56zM266 62h56v30h-56z" />
			<path
				fill="#0a0a1e"
				d="M160 62h2v30h-2zM178 62h2v30h-2zM284 62h2v30h-2zM302 62h2v30h-2zM142 76h56v2h-56zM266 76h56v2h-56z"
			/>
		</>
	),
	rust: (
		<>
			<path fill="#e2b36b" d="M0 0h467v181H0z" />
			<path fill="#edc886" d="M0 44h467v44H0z" />
			<path fill="#b4703f" d="M0 104l80-26 90 18 96-30 90 26 111-20v109H0z" />
			<path fill="#7f452b" d="M0 128l120-16 130 14 110-18 107 14v59H0z" />
			<path
				fill="#54301f"
				d="M92 54h16v80H92zM120 72h16v62h-16zM80 100h72v36H80z"
			/>
			<path fill="#a34f2c" d="M300 70h70v62h-70z" />
			<path
				fill="#6d3420"
				d="M300 70l35-22 35 22zM312 84h16v14h-16zM342 84h16v14h-16zM326 108h18v24h-18z"
			/>
			<path fill="#3a2219" d="M0 150l467-12v43H0z" />
			<path
				fill="#c99655"
				d="M96 40h10v12H96zM104 28h12v12h-12zM118 14h14v14h-14z"
			/>
		</>
	),
};

export function Art({ game, className }: { game: GameId; className?: string }) {
	return (
		<svg
			className={className}
			viewBox="0 0 467 181"
			preserveAspectRatio="xMidYMid slice"
			aria-hidden="true"
		>
			{SCENES[game]}
		</svg>
	);
}
