"use client";

import { useEffect, useRef } from "react";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

type LoopVideoProps = {
	src: string;
	poster?: string;
	/** Text for screen readers. Without it the video is decorative. */
	alt?: string;
	className?: string;
};

/*
  Muted looping video. There is no `autoPlay` attribute on purpose: it plays
  from JS only while it is on screen and the user has not asked for reduced
  motion, so those users only see the poster (or the first frame). It also
  reacts if the setting changes.
*/
export function LoopVideo({ src, poster, alt, className }: LoopVideoProps) {
	const ref = useRef<HTMLVideoElement>(null);

	useEffect(() => {
		const video = ref.current;
		if (!video) return;

		const query = window.matchMedia(REDUCED_MOTION);
		let inView = false;

		const sync = () => {
			if (inView && !query.matches) {
				// play() rejects if the browser blocks autoplay; the poster stays.
				video.play().catch(() => {});
			} else {
				video.pause();
			}
		};

		const observer = new IntersectionObserver(([entry]) => {
			inView = entry.isIntersecting;
			sync();
		});

		observer.observe(video);
		query.addEventListener("change", sync);
		return () => {
			observer.disconnect();
			query.removeEventListener("change", sync);
		};
	}, [src]);

	return (
		<video
			ref={ref}
			className={className}
			src={src}
			poster={poster}
			muted
			loop
			playsInline
			preload="metadata"
			tabIndex={-1}
			{...(alt ? { role: "img", "aria-label": alt } : { "aria-hidden": true })}
		/>
	);
}
