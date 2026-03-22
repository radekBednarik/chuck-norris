import { useEffect, useState } from "react";

const IMAGES = [
	"/chnorris/chuck_norris.webp",
	"/chnorris/chnorris_from_water.webp",
	"/chnorris/chnorris_hero_stance.webp",
	"/chnorris/chnorris_guns_blazing.webp",
	"/chnorris/chnorris_high_kick.webp",
];

const INTERVAL_MS = 5000;

export default function HeroBackground() {
	const [current, setCurrent] = useState(0);

	useEffect(() => {
		const timer = setInterval(() => {
			setCurrent((i) => (i + 1) % IMAGES.length);
		}, INTERVAL_MS);
		return () => clearInterval(timer);
	}, []);

	return (
		<div className="absolute inset-0 overflow-hidden">
			{IMAGES.map((src, idx) => (
				<img
					key={src}
					src={src}
					alt=""
					aria-hidden="true"
					className="absolute inset-0 h-full w-full object-contain md:object-cover object-top"
					fetchPriority={idx === 0 ? "high" : "low"}
					loading={idx === 0 ? "eager" : "lazy"}
					style={{
						opacity: idx === current ? 1 : 0,
						transition: "opacity 1200ms ease-in-out",
					}}
				/>
			))}
			{/* Warm dark overlay — ensures text legibility and fades into the jokes section */}
			<div
				aria-hidden="true"
				className="absolute inset-0"
				style={{
					background:
						"linear-gradient(to bottom, rgba(10,5,0,0.50) 0%, rgba(15,8,0,0.68) 55%, rgba(15,10,5,1) 100%)",
				}}
			/>
		</div>
	);
}
