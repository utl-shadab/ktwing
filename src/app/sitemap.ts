import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://ktwing.com'; // Replace with actual domain

    const routes = [
        '',
        '/about',
        '/gallery',
        '/teams',
        '/players',
        '/community',
        '/join',
        '/plans/sports-festival',
        '/plans/health',
        '/plans/women-empowerment',
        '/plans/youth',
        '/plans/cultural',
    ];

    return routes.map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: route === '' ? 1 : 0.8,
    }));
}
