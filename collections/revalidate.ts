import { revalidateTag } from "next/cache";
import type { PayloadRequest } from "payload";

/** Cache tag of the home content (see app/_lib/home.ts). */
export const HOME_TAG = "home";

/** Cache tag of the artists (see app/_lib/artists.ts). */
export const ARTISTS_TAG = "artists";

/**
 * Returns a hook that marks the given tags as stale after an edit in the
 * admin. Scripts run outside Next, where revalidateTag throws; they pass
 * `context.skipRevalidate`.
 */
export function revalidate(...tags: string[]) {
	return ({ req }: { req: PayloadRequest }) => {
		if (req.context.skipRevalidate) return;
		for (const tag of tags) revalidateTag(tag, "max");
	};
}
