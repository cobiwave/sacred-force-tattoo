import "server-only";
import config from "@payload-config";
import { cacheLife, cacheTag } from "next/cache";
import { getPayload } from "payload";
import { ARTISTS_TAG } from "@/collections/revalidate";
import { urlOf } from "./media-url";

export type Artist = {
	id: number;
	name: string;
	role: string;
	image: string;
	instagram: string;
};

/**
 * The artists from Payload, in the order set in the admin. Cached for a day,
 * or until an edit in the admin revalidates ARTISTS_TAG.
 */
export async function getArtists(): Promise<Artist[]> {
	"use cache";
	cacheLife("days");
	cacheTag(ARTISTS_TAG);

	const payload = await getPayload({ config });
	const { docs } = await payload.find({
		collection: "artists",
		sort: "_order",
		depth: 1,
		pagination: false,
	});

	return docs.flatMap(({ id, name, role, photo, instagram }) => {
		const image = urlOf(photo);
		return image ? { id, name, role, image, instagram } : [];
	});
}
