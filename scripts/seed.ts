/*
  Loads the site's original content into an empty database, with the files from
  public/assets. `pnpm run ci` runs it on every Vercel build; once the home has
  content it does nothing. If it fails halfway, run it again: it continues
  where it stopped. Outside local, it needs NODE_ENV=production, or Payload
  pushes the schema without migrations.
*/
import path from "node:path";
import config from "@payload-config";
import { getPayload } from "payload";

const payload = await getPayload({ config });

// A new object per call: the storage plugin writes a flag on it.
const context = () => ({ skipRevalidate: true });

async function upload(file: string) {
	const { name, ext } = path.parse(file);
	const { docs } = await payload.find({
		collection: "media",
		// Payload adds "-1" if a file with that name is already in media/.
		where: { filename: { in: [`${name}${ext}`, `${name}-1${ext}`] } },
		limit: 1,
	});
	if (docs[0]) return docs[0].id;

	const { id } = await payload.create({
		collection: "media",
		data: {},
		filePath: path.resolve("public/assets", file),
		context: context(),
	});
	return id;
}

// The home content is saved last, so it marks a finished seed.
const home = await payload.findGlobal({ slug: "home", depth: 0 });

if (home.hero?.video) {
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
		const { totalDocs } = await payload.count({
			collection: "artists",
			where: { name: { equals: artist.name } },
		});
		if (totalDocs > 0) continue;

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
		// Globals validate uploads with access control on, even in the Local
		// API, and Media is only readable by a logged-in user.
		user: { collection: "users" },
		context: context(),
	});

	payload.logger.info("Contenido inicial cargado.");
}

process.exit(0);
