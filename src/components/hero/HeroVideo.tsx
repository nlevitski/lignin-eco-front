'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './hero.module.scss';

const videoMedia = '(min-width: 961px) and (prefers-reduced-motion: no-preference)';

type HeroVideoProps = {
	src: string;
	type: string;
	labels: { play: string; pause: string; playLabel: string; pauseLabel: string };
};

export function HeroVideo({ src, type, labels }: HeroVideoProps) {
	const videoRef = useRef<HTMLVideoElement>(null);
	const pausedByUser = useRef(false);
	const inViewport = useRef(false);
	const [hasFrame, setHasFrame] = useState(false);
	const [isPlaying, setIsPlaying] = useState(false);

	useEffect(() => {
		const video = videoRef.current;
		if (!video) return;

		const media = window.matchMedia(videoMedia);
		const syncPlayback = () => {
			if (!media.matches || !inViewport.current) {
				video.pause();
				return;
			}
			if (pausedByUser.current) return;

			if (!video.currentSrc) {
				// Select a source again if the initial viewport was too narrow.
				video.load();
			} else if (video.paused) {
				void video.play().catch(() => setIsPlaying(false));
			} else if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
				// Native autoplay can start before React attaches the playing handler.
				setHasFrame(true);
				setIsPlaying(true);
			}
		};

		const observer = new IntersectionObserver((entries) => {
			inViewport.current = entries[entries.length - 1].isIntersecting;
			syncPlayback();
		});
		observer.observe(video);
		media.addEventListener('change', syncPlayback);
		return () => {
			observer.disconnect();
			media.removeEventListener('change', syncPlayback);
		};
	}, []);

	function showFallback() {
		setHasFrame(false);
		setIsPlaying(false);
	}

	function togglePlayback() {
		const video = videoRef.current;
		if (!video) return;
		pausedByUser.current = !video.paused;
		if (video.paused) {
			void video.play().catch(() => setIsPlaying(false));
		} else {
			video.pause();
		}
	}

	return (
		<div
			className={styles.videoLayer}
			data-hero-video=""
			data-hero-video-visible={hasFrame ? '' : undefined}
		>
			<video
				ref={videoRef}
				className={styles.video}
				aria-hidden="true"
				autoPlay
				muted
				loop
				playsInline
				preload="none"
				onPlaying={({ currentTarget }) => {
					if (!inViewport.current) {
						currentTarget.pause();
						return;
					}
					setHasFrame(true);
					setIsPlaying(true);
				}}
				onPause={() => setIsPlaying(false)}
				onError={showFallback}
			>
				<source src={src} type={type} media={videoMedia} onError={showFallback} />
			</video>
			{hasFrame ? (
				<button
					type="button"
					className={styles.videoControl}
					aria-label={isPlaying ? labels.pauseLabel : labels.playLabel}
					onClick={togglePlayback}
				>
					{isPlaying ? labels.pause : labels.play}
				</button>
			) : null}
		</div>
	);
}
