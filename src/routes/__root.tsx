import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import Footer from "#/components/Footer";
import Header from "#/components/Header";

import appCss from "#/styles.css?url";

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{
				charSet: "utf-8",
			},
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1",
			},
			{
				title: "Chuck Norris",
			},
			{
				name: "description",
				content: "A homage to the legend, the myth, the roundhouse kick.",
			},
		],
		links: [
			{
				rel: "stylesheet",
				href: appCss,
			},
			{
				rel: "icon",
				href: "/favicon.svg",
				type: "image/svg+xml",
			},
		],
	}),
	shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en">
			<head>
				<HeadContent />
			</head>
			<body className="font-sans antialiased overflow-x-hidden bg-[#1a1a1a] selection:bg-amber-700/30 selection:text-amber-100">
				<Header />
				{children}
				<Footer />
				<Scripts />
			</body>
		</html>
	);
}
