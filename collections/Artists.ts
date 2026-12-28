import type { CollectionConfig } from "payload";
import { ARTISTS_TAG, revalidate } from "./revalidate";

/** The team section. Drag the rows in the admin list to change the order. */
export const Artists: CollectionConfig = {
	slug: "artists",
	labels: { singular: "Artista", plural: "Artistas" },
	orderable: true,
	admin: {
		useAsTitle: "name",
		defaultColumns: ["name", "role", "instagram"],
	},
	hooks: {
		afterChange: [revalidate(ARTISTS_TAG)],
		afterDelete: [revalidate(ARTISTS_TAG)],
	},
	fields: [
		{ name: "name", label: "Nombre", type: "text", required: true },
		{
			name: "role",
			label: "Rol",
			type: "text",
			required: true,
			admin: { description: "Por ejemplo: TATUADOR · MANAGER" },
		},
		{
			name: "photo",
			label: "Foto",
			type: "upload",
			relationTo: "media",
			required: true,
			filterOptions: { mimeType: { contains: "image" } },
			admin: { description: "Vertical, en proporción 4:5." },
		},
		{
			name: "instagram",
			label: "Instagram",
			type: "text",
			required: true,
			admin: {
				description:
					"URL completa, por ejemplo https://www.instagram.com/usuario/",
			},
			validate: (value: string | null | undefined) =>
				/^https:\/\/(www\.)?instagram\.com\/[^/\s]+\/?$/.test(value ?? "") ||
				"Ingresá la URL completa del perfil de Instagram.",
		},
	],
};
