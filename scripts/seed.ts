/*
  Loads the site's original content into an empty database, with the files from
  public/assets. Run it once per environment: `pnpm seed`. See the README for
  Preview and Production.
*/
import path from "node:path";
import config from "@payload-config";
import { getPayload } from "payload";

const payload = await getPayload({ config });

// A new object per call: the storage plugin writes a flag on it.
const context = () => ({ skipRevalidate: true });

async function upload(file: string) {
	const { id } = await payload.create({
		collection: "media",
		data: {},
		filePath: path.resolve("public/assets", file),
		context: context(),
	});
	return id;
}

const { totalDocs } = await payload.count({ collection: "media" });

if (totalDocs > 0) {
	payload.logger.info("Ya hay contenido: no se cambió nada.");
} else {
	const artists = [
		{
			name: "Caro Gutiz",
			role: "TATUADORA",
			photo: "team/caro.webp",
			instagram: "https://www.instagram.com/caro.gutiz/",
		},
		{
			name: "David Arana",
			role: "TATUADOR · MANAGER",
			photo: "team/david-arana.webp",
			instagram: "https://www.instagram.com/david__arana/",
		},
	];

	// One at a time: the creation order is the order on the site.
	for (const artist of artists) {
		await payload.create({
			collection: "artists",
			data: { ...artist, photo: await upload(artist.photo) },
			context: context(),
		});
	}

	await payload.updateGlobal({
		slug: "home",
		data: {
			hero: {
				video: await upload("video/bg-video.mp4"),
				poster: await upload("video/bg-video-poster.webp"),
			},
			intro: {
				title:
					"Un estudio de tatuajes en Buenos Aires, con foco en *la calidad, el oficio* y las ideas de cada persona.",
			},
			atmosphere: {
				media: await upload("atmosphere/studio.jpg"),
				alt: "Sacred Force Tattoo Studio",
			},
		},
		context: context(),
	});

	payload.logger.info("Contenido inicial cargado.");
}

process.exit(0);
