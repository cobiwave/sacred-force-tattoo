import "server-only";
import config from "@payload-config";
import { cacheLife, cacheTag } from "next/cache";
import { getPayload } from "payload";
import { HOME_TAG } from "@/collections/revalidate";
import { urlOf } from "./media-url";

export type AtmosphereMedia = {
	type: "image" | "video";
	src: string;
	alt: string;
	/** Only used by videos. */
	poster?: string;
};

export type HomeContent = {
	hero: { video?: string; poster?: string };
	/** Words between *asterisks* are highlighted (see Intro.tsx). */
	introTitle: string;
	atmosphere?: AtmosphereMedia;
};

/**
 * The home content from Payload. Cached for a day, or until an edit in the
 * admin revalidates HOME_TAG.
 */
export async function getHome(): Promise<HomeContent> {
	"use cache";
	cacheLife("days");
	cacheTag(HOME_TAG);

	const payload = await getPayload({ config });
	const { hero, intro, atmosphere } = await payload.findGlobal({
		slug: "home",
		depth: 1,
	});

	const file = atmosphere?.media;
	const src = urlOf(file);
	const isVideo =
		typeof file === "object" && file?.mimeType?.startsWith("video/");

	return {
		hero: { video: urlOf(hero?.video), poster: urlOf(hero?.poster) },
		introTitle: intro?.title ?? "",
		atmosphere: src
			? {
					type: isVideo ? "video" : "image",
					src,
					alt: atmosphere.alt,
					poster: urlOf(atmosphere.poster),
				}
			: undefined,
	};
}
