import type { GlobalConfig } from "payload";
import { HOME_TAG, revalidate } from "../collections/revalidate";

/** Editable content of the home page, one tab per section. */
export const Home: GlobalConfig = {
	slug: "home",
	label: "Inicio",
	hooks: { afterChange: [revalidate(HOME_TAG)] },
	fields: [
		{
			type: "tabs",
			tabs: [
				{
					name: "hero",
					label: "Hero",
					fields: [
						{
							name: "video",
							label: "Video de fondo (.mp4 sin sonido)",
							type: "upload",
							relationTo: "media",
							required: true,
							filterOptions: { mimeType: { equals: "video/mp4" } },
						},
						{
							name: "poster",
							label: "Imagen de portada",
							type: "upload",
							relationTo: "media",
							filterOptions: { mimeType: { contains: "image" } },
							admin: {
								description:
									"Se ve mientras carga el video y cuando el visitante pide menos movimiento. Al cambiar el video, cambiala también.",
							},
						},
					],
				},
				{
					name: "intro",
					label: "Intro",
					fields: [
						{
							name: "title",
							label: "Título",
							type: "textarea",
							required: true,
							defaultValue:
								"Un estudio de tatuajes en Buenos Aires, con foco en *la calidad, el oficio* y las ideas de cada persona.",
							admin: {
								description:
									"Poné entre *asteriscos* las palabras que van en gris.",
							},
						},
					],
				},
				{
					name: "atmosphere",
					label: "Ambiente",
					fields: [
						{
							name: "media",
							label: "Imagen o video (.mp4 sin sonido)",
							type: "upload",
							relationTo: "media",
							required: true,
						},
						{
							name: "alt",
							label: "Descripción",
							type: "text",
							required: true,
							defaultValue: "Sacred Force Tattoo Studio",
							admin: {
								description:
									"Qué se ve en la imagen o el video, para lectores de pantalla.",
							},
						},
						{
							name: "poster",
							label: "Imagen de portada del video",
							type: "upload",
							relationTo: "media",
							filterOptions: { mimeType: { contains: "image" } },
							admin: {
								description: "Opcional, y solo se usa si arriba hay un video.",
							},
						},
					],
				},
			],
		},
	],
};
