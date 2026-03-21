import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import Footer from "#/components/Footer";
import Header from "#/components/Header";

import appCss from "#/styles.css?url";

const SITE_URL = "https://chuck-norris.site";
const OG_IMAGE = `${SITE_URL}/chnorris/chuck_norris.webp`;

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
			{ name: "robots", content: "index, follow" },
			{ name: "theme-color", content: "#1a1a1a" },
			// Open Graph
			{ property: "og:type", content: "website" },
			{ property: "og:url", content: SITE_URL },
			{ property: "og:title", content: "Chuck Norris" },
			{
				property: "og:description",
				content: "A homage to the legend, the myth, the roundhouse kick.",
			},
			{ property: "og:image", content: OG_IMAGE },
			{ property: "og:image:width", content: "1536" },
			{ property: "og:image:height", content: "1024" },
			{ property: "og:image:type", content: "image/webp" },
			{ property: "og:image:alt", content: "Chuck Norris" },
			{ property: "og:site_name", content: "Chuck Norris" },
			{ property: "og:locale", content: "en_US" },
			// Twitter Card
			{ name: "twitter:card", content: "summary_large_image" },
			{ name: "twitter:title", content: "Chuck Norris" },
			{
				name: "twitter:description",
				content: "A homage to the legend, the myth, the roundhouse kick.",
			},
			{ name: "twitter:image", content: OG_IMAGE },
			{ name: "twitter:image:alt", content: "Chuck Norris" },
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
			{
				rel: "canonical",
				href: SITE_URL,
			},
		],
		scripts: [
			{
				type: "application/ld+json",
				children: JSON.stringify({
					"@context": "https://schema.org",
					"@type": "WebSite",
					name: "Chuck Norris",
					description:
						"A homage to the legend, the myth, the roundhouse kick.",
					url: SITE_URL,
				}),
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
