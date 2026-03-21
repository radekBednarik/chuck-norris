export default function Footer() {
	return (
		<footer className="border-t border-amber-900/20 bg-[#0a0604] py-10 text-center">
			<p className="text-[0.65rem] font-sans tracking-[0.3em] uppercase text-parchment/30">
				&copy; {new Date().getFullYear()} Chuck Norris Fan Page
				&nbsp;&mdash;&nbsp; He approved this message.
			</p>
		</footer>
	);
}
