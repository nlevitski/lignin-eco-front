import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
	output: 'standalone',
	experimental: {
		globalNotFound: true,
	},
	images: {
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'lignineco.com',
				pathname: '/uploads/**',
			},
			{
				protocol: 'http', // или 'https' в продакшене
				hostname: 'localhost',
				pathname: '/**', // Разрешить все пути
			},
			// DEV_DOMAIN может быть не задан (например, при build без .env),
			// поэтому пропускаем пустые hostname — иначе Next.js падает
			// на этапе "Collecting build traces" с "Expected a non-empty string".
			...(process.env.DEV_DOMAIN
				? [
						{
							protocol: 'http' as const,
							hostname: process.env.DEV_DOMAIN,
							pathname: '/**',
						},
					]
				: []),
			{
				protocol: 'http',
				hostname: 'localhost',
				port: '1337',
				pathname: '/uploads/**', // Точный путь для Strapi uploads
			},
			// Добавляем шаблон для API, если вы хотите использовать изображения оттуда
			{
				protocol: 'http',
				hostname: 'localhost',
				port: '1337', // Для Strapi
				pathname: '/api/**', // Для API путей
			},
		],
	},
	async rewrites() {
		const strapiUrl =
			process.env.STRAPI_REWRITE_URL ||
			process.env.STRAPI_URL ||
			process.env.NEXT_PUBLIC_STRAPI_URL ||
			'http://localhost:1337';
		return [
			{
				source: '/uploads/:path*',
				destination: `${strapiUrl}/uploads/:path*`,
			},
			{
				source: '/api/:path*',
				destination: `${strapiUrl}/api/:path*`,
			},
		];
	},
	async redirects() {
		return [
			// Перенаправляем запросы к иконкам на статические файлы
			{
				source: '/apple-touch-icon.png',
				destination: '/apple-icon-180x180.png',
				permanent: false,
			},
			{
				source: '/apple-touch-icon-precomposed.png',
				destination: '/apple-icon-180x180.png',
				permanent: false,
			},
		];
	},
	// async headers() {
	// 	return [
	// 		{
	// 			source: '/sitemap.xml',
	// 			headers: [{ key: 'Content-Type', value: 'application/xml' }],
	// 		},
	// 	];
	// },
};
const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
