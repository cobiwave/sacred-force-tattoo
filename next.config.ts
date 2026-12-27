import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";

// Only this project's Blob store may go through the image optimizer.
const blobStoreId = process.env.BLOB_READ_WRITE_TOKEN?.match(
	/^vercel_blob_rw_([a-z\d]+)_/i,
)?.[1]?.toLowerCase();

const nextConfig: NextConfig = {
	cacheComponents: true,
	images: {
		remotePatterns: blobStoreId
			? [new URL(`https://${blobStoreId}.public.blob.vercel-storage.com/**`)]
			: [],
	},
};

export default withPayload(nextConfig);
