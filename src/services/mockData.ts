// Deterministic pseudo-random number generator
const mulberry32 = (a: number) => {
    return () => {
        var t = a += 0x6D2B79F5;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
};

const stringToSeed = (str: string) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = ((hash << 5) - hash) + str.charCodeAt(i);
        hash |= 0;
    }
    return hash + 2147483647 + 1; // Ensure check positive
};

export const getMockData = (domain: string) => {
    const seed = stringToSeed(domain);
    const random = mulberry32(seed);

    // Helper for random int
    const randInt = (min: number, max: number) => Math.floor(random() * (max - min + 1)) + min;
    // Helper for random float
    const randFloat = (min: number, max: number) => random() * (max - min) + min;

    const authorityScore = randInt(10, 99);

    // Format helpers
    const fmtNum = (n: number) => n >= 1000000 ? (n / 1000000).toFixed(1) + 'M' : n >= 1000 ? (n / 1000).toFixed(1) + 'K' : n;
    const fmtCurr = (n: number) => '$' + n.toFixed(2);

    return {
        overview: {
            authorityScore,
            organicTraffic: fmtNum(randInt(5000, 5000000)),
            paidTraffic: fmtNum(randInt(0, 100000)),
            backlinks: fmtNum(randInt(100, 10000000)),
            authorityChange: randInt(-5, 5),
            organicChange: randInt(-20, 25),
            paidChange: randInt(-30, 40),
            backlinksChange: randInt(0, 5),
        },
        trafficHistory: Array.from({ length: 7 }, (_, i) => {
            const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
            return {
                name: days[i],
                organic: randInt(1000, 50000),
                paid: randInt(100, 10000),
            };
        }),
        keywordDist: [
            { name: 'Top 3', count: randInt(10, 500) },
            { name: '4-10', count: randInt(50, 2000) },
            { name: '11-20', count: randInt(100, 5000) },
            { name: '21-50', count: randInt(200, 10000) },
            { name: '51-100', count: randInt(500, 20000) },
        ],
        siteAudit: {
            healthScore: randInt(60, 100),
            crawledPages: randInt(100, 5000),
            errors: randInt(0, 150),
            warnings: randInt(5, 500),
            notices: randInt(20, 1000),
            topIssues: [
                { type: random() > 0.7 ? 'error' : 'warning', count: randInt(1, 100), label: 'Broken links (4xx)', description: 'Links returning 4xx error code' },
                { type: random() > 0.5 ? 'error' : 'warning', count: randInt(1, 50), label: 'Missing title tags', description: 'Pages without title tags' },
                { type: random() > 0.6 ? 'warning' : 'notice', count: randInt(10, 500), label: 'Slow load speed', description: 'Pages taking > 1s' },
                { type: 'notice', count: randInt(50, 500), label: 'Missing meta desc', description: 'Pages lacking descriptions' },
            ].sort((a, b) => b.count - a.count)
        },
        organicKeywords: Array.from({ length: 20 }, (_) => {
            const kwPrefixes = ['best', 'top', 'buy', 'cheap', 'free', 'how to', 'guide for'];
            const kwRoots = ['seo', 'marketing', 'tools', 'software', 'audit', 'analytics', 'ranking', 'backlinks'];
            const kwTopic = domain.split('.')[0];
            const keyword = `${kwPrefixes[randInt(0, kwPrefixes.length - 1)]} ${kwTopic} ${kwRoots[randInt(0, kwRoots.length - 1)]}`;

            return {
                keyword,
                volume: fmtNum(randInt(100, 50000)),
                difficulty: randInt(10, 100),
                cpc: fmtCurr(randFloat(0.5, 50)),
                traffic: fmtNum(randInt(10, 5000)),
                position: randInt(1, 100),
                change: randInt(-5, 5)
            };
        }),
        ads: {
            keywordsCount: randInt(5, 2000),
            trafficEst: fmtNum(randInt(100, 50000)),
            costEst: fmtNum(randInt(1000, 500000)),
            copies: [
                {
                    title: `Best ${domain.split('.')[0]} Service`,
                    url: `www.${domain}/service`,
                    keywords: randInt(3, 20),
                    cpc: fmtCurr(randFloat(1, 25))
                },
                {
                    title: `Get Started with ${domain.split('.')[0]}`,
                    url: `www.${domain}/signup`,
                    keywords: randInt(2, 15),
                    cpc: fmtCurr(randFloat(2, 15))
                },
            ],
            ppcKeywords: Array.from({ length: 5 }, (_) => ({
                keyword: `${domain.split('.')[0]} ${['pricing', 'login', 'review', 'alternatives'][randInt(0, 3)]}`,
                volume: fmtNum(randInt(100, 10000)),
                cpc: fmtCurr(randFloat(0.5, 30)),
                competition: parseFloat(randFloat(0.1, 1.0).toFixed(2))
            }))
        }
    };
};
