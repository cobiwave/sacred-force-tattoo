import type { CollectionConfig } from "payload";
import { ARTISTS_TAG, HOME_TAG, revalidate } from "./revalidate";

/** Videos and photos, stored in Vercel Blob (see payload.config.ts). */
export const Media: CollectionConfig = {
	slug: "media",
	labels: { singular: "Media", plural: "Media" },
	access: {
		// Blob serves its files itself. Without the token they go through
		// Payload, so visitors need read access to see them.
		read: ({ req }) =>
			Boolean(req.user) || !process.env.BLOB_READ_WRITE_TOKEN,
	},
	upload: {
		// No SVG: next/image does not optimize it.
		mimeTypes: [
			"video/mp4",
			"image/jpeg",
			"image/png",
			"image/webp",
			"image/avif",
		],
	},
	hooks: {
		afterChange: [revalidate(HOME_TAG, ARTISTS_TAG)],
		afterDelete: [revalidate(HOME_TAG, ARTISTS_TAG)],
	},
	fields: [],
};
