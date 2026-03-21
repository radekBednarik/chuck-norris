import { createFileRoute } from "@tanstack/react-router";
import HeroBackground from "#/components/HeroBackground";
import JokesCarousel from "#/components/JokesCarousel";

export const Route = createFileRoute("/")({ component: HomePage });

function HomePage() {
	return (
		<main>
			{/* ── HERO ─────────────────────────────────────────────── */}
			<section className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden">
				<HeroBackground />

				{/* Hero content */}
				<div className="relative z-10 px-6 text-center">
					<p className="mb-6 text-[0.65rem] font-bold tracking-[0.4em] uppercase text-amber-400/90">
						The Legend. The Myth. The Fist.
					</p>

					<h1
						className="hero-title text-white"
						style={{
							fontSize: "clamp(5rem, 18vw, 14rem)",
							textShadow:
								"0 2px 32px rgba(200,133,42,0.35), 0 0 80px rgba(200,133,42,0.12)",
						}}
					>
						Chuck
						<br />
						Norris
					</h1>

					<div className="mx-auto mt-8 h-px w-20 bg-amber-500/70" />

					<p className="mt-6 text-[0.7rem] tracking-[0.35em] uppercase text-parchment/60">
						Facts. Legends. Roundhouse kicks.
					</p>
				</div>

				{/* Scroll cue */}
				<div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2">
					<span className="text-[0.6rem] tracking-[0.3em] uppercase text-amber-400/50">
						Scroll
					</span>
					<div className="h-10 w-px bg-gradient-to-b from-amber-500/50 to-transparent" />
				</div>
			</section>

			{/* ── JOKES ────────────────────────────────────────────── */}
			<section className="border-t border-amber-900/30 bg-[#0f0a05]">
				<div className="mx-auto max-w-5xl">
					<div className="pt-16 text-center">
						<p className="text-[0.6rem] font-bold tracking-[0.4em] uppercase text-amber-600/80">
							Chuck Norris Facts
						</p>
						<div className="mx-auto mt-4 h-px w-12 bg-amber-800/40" />
					</div>

					<JokesCarousel />

					<div className="pb-14 text-center">
						<p className="text-[0.6rem] tracking-wide text-parchment/20 uppercase">
							Auto-advancing &mdash; new fact every 6 seconds
						</p>
					</div>
				</div>
			</section>
		</main>
	);
}
