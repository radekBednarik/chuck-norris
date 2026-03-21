import { useEffect, useRef, useState } from "react";
import jokes from "#/content/jokes.json";

const DISPLAY_MS = 6000;
const FADE_MS = 400;

export default function JokesCarousel() {
	const [index, setIndex] = useState(0);
	const [visible, setVisible] = useState(true);
	const fadeTimerRef = useRef<number | null>(null);

	useEffect(() => {
		const interval = setInterval(() => {
			setVisible(false);
			fadeTimerRef.current = window.setTimeout(() => {
				setIndex((i) => (i + 1) % jokes.length);
				setVisible(true);
			}, FADE_MS + 50);
		}, DISPLAY_MS);

		return () => {
			clearInterval(interval);
			if (fadeTimerRef.current !== null) {
				clearTimeout(fadeTimerRef.current);
			}
		};
	}, []);

	const joke = jokes[index];

	return (
		<div className="relative px-6 py-16">
			{/* Decorative opening quote */}
			<span
				aria-hidden="true"
				className="pointer-events-none absolute left-6 top-4 select-none text-[8rem] leading-none text-amber-700/15 sm:left-10 sm:text-[10rem]"
				style={{ fontFamily: "Georgia, serif" }}
			>
				&ldquo;
			</span>

			<div
				aria-live="polite"
				aria-atomic="true"
				className="relative z-10 mx-auto max-w-3xl text-center"
				style={{
					opacity: visible ? 1 : 0,
					transition: `opacity ${FADE_MS}ms ease`,
				}}
			>
				<p
					className="mb-8 text-2xl leading-relaxed text-parchment sm:text-3xl lg:text-4xl"
					style={{ fontFamily: "var(--font-serif)" }}
				>
					{joke.joke}
				</p>

				<span className="inline-block rounded-sm border border-amber-700/40 px-4 py-1.5 text-[0.65rem] font-bold tracking-[0.25em] text-amber-400/80 uppercase">
					{joke.category}
				</span>
			</div>

			{/* Progress bar — key forces re-mount on joke change, restarting animation */}
			<div className="mx-auto mt-12 max-w-xs h-px bg-amber-900/30">
				<div key={index} className="h-full bg-amber-600/50 joke-progress" />
			</div>
		</div>
	);
}
