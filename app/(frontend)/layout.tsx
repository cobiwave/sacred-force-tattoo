import type { Metadata } from "next";
import { GridOverlayLoader } from "@/app/_components/GridOverlay/GridOverlayLoader";
import { CustomCursor } from "@/app/_components/CustomCursor/CustomCursor";
import "@/app/globals.css";

export const metadata: Metadata = {
	title: {
		default: "Sacred Force Tattoo — Buenos Aires",
		template: "%s — Sacred Force Tattoo",
	},
	description:
		"Estudio de tatuajes en Tribunales, Buenos Aires. Conocé al equipo de Sacred Force Tattoo y explorá sus trabajos.",
};

export default function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="es-AR">
			<body>
				<noscript>
					<style>{"[data-reveal] { visibility: visible !important; }"}</style>
				</noscript>
				{children}
				<CustomCursor />
				<GridOverlayLoader />
			</body>
		</html>
	);
}
