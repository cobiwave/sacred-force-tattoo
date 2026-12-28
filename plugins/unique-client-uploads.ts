import type { CollectionSlug, Plugin } from "payload";
import { getSafeFileName } from "payload/internal";
import { getSanitizedUploadFilename } from "payload/shared";

/** Endpoint that vercelBlobStorage adds for `clientUploads`. */
const UPLOAD_ROUTE = "/vercel-blob-client-upload-route";

/**
 * Picks a free filename before the browser uploads to Blob. Goes after
 * vercelBlobStorage in the plugins list.
 *
 * Without it (Payload 3.97.0), a file with the name of an existing one
 * overwrites that one in Blob, and Payload then saves the new document with a
 * "-1" name that does not exist there, so its URL is a 404.
 */
export const uniqueClientUploads: Plugin = (config) => ({
	...config,
	endpoints: config.endpoints?.map((endpoint) => {
		if (endpoint.path !== UPLOAD_ROUTE) return endpoint;

		return {
			...endpoint,
			handler: async (req) => {
				const isIssuing = req.searchParams.get("issue-client-upload") === "1";

				if (isIssuing && req.user && req.json) {
					const body = await req.json();
					const collectionSlug = body?.collectionSlug as CollectionSlug;
					const upload = req.payload.collections[collectionSlug]?.config.upload;

					if (upload && typeof body.filename === "string") {
						// The same check Payload runs when it saves the document.
						body.filename = await getSafeFileName({
							collectionSlug,
							desiredFilename: getSanitizedUploadFilename(body.filename),
							req,
							staticPath: upload.staticDir,
						});
					}
					req.json = async () => body;
				}

				return endpoint.handler(req);
			},
		};
	}),
});
