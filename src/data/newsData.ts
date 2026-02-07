export interface Article {
    id: string;
    slug: string;
    title: string;
    excerpt: string;
    content: string;
    image: string;
    date: string;
    author: string;
    category: string;
    readTime: string;
    featured?: boolean;
}

export const newsData: Article[] = [
    {
        id: '1',
        slug: 'national-kabaddi-championship-2025-winners',
        title: 'National Kabaddi Championship 2025: Team Haryana Takes the Trophey',
        excerpt: 'In a thrilling final match against Tamil Nadu, Haryana emerged victorious with a score of 45-38.',
        content: `
            <p>The 71st Senior National Kabaddi Championship concluded yesterday with an electrifying final between Haryana and Tamil Nadu. The stadium was packed with enthusiasts cheering for their favorite teams.</p>
            <h3>Match Highlights</h3>
            <p>Haryana started strong, maintaining a lead of 10 points in the first half. The raiders displayed exceptional agility, while the defense held the line against Tamil Nadu's aggressive attacks.</p>
            <p>Key player Pawan Sehrawat scored a Super 10, turning the tide in critical moments. "It was a team effort," said the captain post-match. "We trained hard for this moment."</p>
            <h3>Future Prospects</h3>
            <p>With this win, several players from the Haryana squad are now top contenders for the upcoming Pro Kabaddi League auctions. The selection committee has noted the exceptional talent on display.</p>
        `,
        image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop',
        date: '2025-10-15',
        author: 'Sports Desk',
        category: 'Sports',
        readTime: '4 min',
        featured: true
    },
    {
        id: '2',
        slug: 'education-reform-new-policy-2025',
        title: 'New Education Policy 2025: Focus on Vocational Training',
        excerpt: 'The Ministry of Education announces major shifts in the secondary school curriculum, emphasizing practical skills.',
        content: `
            <p>In a landmark decision, the Ministry of Education has unveiled the New Education Policy (NEP) 2025 updates. The primary focus is to integrate vocational training into the mainstream curriculum starting from Class 6.</p>
            <h3>Key Changes</h3>
            <ul>
                <li>Mandatory coding classes for all students.</li>
                <li>Internship opportunities for Class 9-12 students.</li>
                <li>Reduction in syllabus volume to encourage critical thinking.</li>
            </ul>
            <p>Experts believe this move will bridge the gap between academic knowledge and industry requirements.</p>
        `,
        image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=2022&auto=format&fit=crop',
        date: '2025-10-12',
        author: 'Education Bureau',
        category: 'Education',
        readTime: '5 min'
    },
    {
        id: '3',
        slug: 'community-health-drive-rural-india',
        title: 'Massive Health Drive Launched in Rural Districts',
        excerpt: 'A new initiative aims to provide free health checkups to over 100,000 villagers across 50 districts.',
        content: `
            <p>To combat the rising cases of lifestyle diseases in rural areas, a coalition of non-profits has launched "Swasth Gaon" (Healthy Village), a massive health drive.</p>
            <p>Mobile clinics equipped with diagnostic tools will travel to remote locations, offering free checkups for diabetes, hypertension, and vision issues.</p>
            <h3>Impact</h3>
            <p>Early detection allows for timely intervention, potentially saving thousands of lives. The initiative also includes awareness camps on hygiene and nutrition.</p>
        `,
        image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop',
        date: '2025-10-10',
        author: 'Health Correspondent',
        category: 'Community',
        readTime: '3 min'
    },
    {
        id: '4',
        slug: 'local-artist-global-stage',
        title: 'Local Artist Wins Prestigious International Award',
        excerpt: 'A young painter from our city has been recognized at the Global Art Forum in Paris for her sustainable art.',
        content: `
            <p>Riya Sharma, a 22-year-old artist, has brought pride to the city by winning the "Emerging Talent" award at the Global Art Forum in Paris.</p>
            <p>Her series, titled "Roots of Resilience," uses eco-friendly materials to depict the struggle and beauty of urban life coexisting with nature.</p>
        `,
        image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=2080&auto=format&fit=crop',
        date: '2025-10-08',
        author: 'Culture Beat',
        category: 'Local',
        readTime: '2 min'
    },
    {
        id: '5',
        slug: 'green-initiative-tree-plantation',
        title: 'City Targets 1 Million Trees by 2026',
        excerpt: 'The municipal corporation partners with NGOs to increase the citys green cover by 15% in the next year.',
        content: `
            <p>The "Green City 2026" roadmap was unveiled today. The ambitious plan involves planting 1 million native trees across parks, road dividers, and vacant lands.</p>
            <p>Residents are encouraged to adopt a sapling. "It's not just about planting, it's about nurturing," said the Mayor.</p>
        `,
        image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb7d5b43?q=80&w=2070&auto=format&fit=crop',
        date: '2025-10-05',
        author: 'City Reporter',
        category: 'Initiatives',
        readTime: '3 min'
    }
];
