import type { Document, HeroSection, ImageSizes, SingleMedia } from '@/dal/common';
import { getTranslations } from 'next-intl/server';
import { HeroVideo } from './HeroVideo';
import styles from './hero.module.scss';

type HeroProps = {
	data: Document<HeroSection>;
	locale: string;
};

function imageUrl(image?: SingleMedia, size?: ImageSizes) {
	const url = (size ? image?.formats?.[size]?.url : undefined) || image?.url;
	return url ? `url(${JSON.stringify(url)})` : 'none';
}

export const Hero = async ({
	data: { title, subtitle, background, heroVideo, documentId },
	locale,
}: HeroProps) => {
	const [desktop, mobile = desktop] = background ?? [];
	const t = heroVideo?.url ? await getTranslations({ locale, namespace: 'heroVideo' }) : null;
	return (
		<>
			<style>
				{`
        @media (min-width: 240px) and (max-width: 319px) {
          .container-${documentId} {
            background-image: linear-gradient(to bottom, rgba(0,0,0,0), rgba(0,0,0,0.5)), ${imageUrl(mobile, 'xsmall')};
          }
        }
        @media (min-width: 320px) and (max-width: 480px) {
          .container-${documentId} {
            background-image: linear-gradient(to bottom, rgba(0,0,0,0), rgba(0,0,0,0.5)), ${imageUrl(mobile, 'small')};
          }
        }
        @media (min-width: 481px) and (max-width: 768px) {
          .container-${documentId} {
            background-image: linear-gradient(to bottom, rgba(0,0,0,0), rgba(0,0,0,0.5)), ${imageUrl(mobile, 'medium')};
          }
        }
        @media (min-width: 769px) and (max-width: 1024px) {
          .container-${documentId} {
            background-image: linear-gradient(to bottom, rgba(0,0,0,0), rgba(0,0,0,0.5)), ${imageUrl(desktop, 'medium')};
          }
        }
        @media (min-width: 1025px) and (max-width: 1440px) {
          .container-${documentId} {
            background-image: linear-gradient(to bottom, rgba(0,0,0,0), rgba(0,0,0,0.5)), ${imageUrl(desktop, 'large')};
          }
        }
        @media (min-width: 1441px) and (max-width: 1920px) {
          .container-${documentId} {
            background-image: linear-gradient(to bottom, rgba(0,0,0,0), rgba(0,0,0,0.5)), ${imageUrl(desktop, 'xlarge')};
          }
        }
        @media (min-width: 1921px) {
          .container-${documentId} {
            background-image: linear-gradient(to bottom, rgba(0,0,0,0), rgba(0,0,0,0.5)), ${imageUrl(desktop)};
          }
        }
        `}
			</style>
			<div className={`${styles.container} container-${documentId}`}>
				{heroVideo?.url && t ? (
					<HeroVideo
						key={heroVideo.url}
						src={heroVideo.url}
						type={heroVideo.mime}
						labels={{
							play: t('play'),
							pause: t('pause'),
							playLabel: t('playLabel'),
							pauseLabel: t('pauseLabel'),
						}}
					/>
				) : null}
				<h1 className={styles.title}>{title}</h1>
				<h2 className={styles.subtitle}>{subtitle}</h2>
				{/* <RichTextRenderer content={content} styles={styles} /> */}
				{/* <Button
					value={'Оставить заявку'}
					bold
					big
					href={'#feedback-section'}
					alpha50
				/> */}
			</div>
		</>
	);
};
