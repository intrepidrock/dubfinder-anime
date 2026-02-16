const { addonBuilder, serveHTTP } = require('stremio-addon-sdk');
const https = require('https');

const manifest = {
    id: 'org.dubfinder.complete',
    version: '2.0.0',
    name: 'DubFinder - Complete Anime',
    description: 'Browse popular anime + dubbed streams sorted first',
    resources: ['catalog', 'meta', 'stream'],
    types: ['series'],
    catalogs: [
        {
            type: 'series',
            id: 'anime-airing',
            name: '🔥 Popular Airing',
            extra: [
                { name: 'search', isRequired: false },
                { name: 'skip', isRequired: false }
            ]
        },
        {
            type: 'series',
            id: 'anime-popular',
            name: '⭐ All-Time Popular',
            extra: [
                { name: 'search', isRequired: false },
                { name: 'skip', isRequired: false }
            ]
        },
        {
            type: 'series',
            id: 'anime-upcoming',
            name: '🆕 New Seasons',
            extra: [
                { name: 'search', isRequired: false },
                { name: 'skip', isRequired: false }
            ]
        }
    ],
    idPrefixes: ['kitsu']
};

const builder = new addonBuilder(manifest);

// ============================================================================
// DUB DETECTION & SORTING
// ============================================================================

const DUB_KEYWORDS = [
    'dub', 'dubbed', 'english dub', 'eng dub', 'dual audio',
    'multi audio', '[dub]', '(dub)', 'english audio', 'multi-audio',
    'dual-audio', 'eng-dub'
];

function isDubbed(title) {
    if (!title) return false;
    const lower = title.toLowerCase();
    return DUB_KEYWORDS.some(keyword => lower.includes(keyword.toLowerCase()));
}

function scoreStream(stream) {
    let score = 0;
    const title = (stream.title || stream.name || '').toLowerCase();
    
    if (isDubbed(title)) score += 100000;
    
    if (title.includes('2160p') || title.includes('4k')) score += 40;
    else if (title.includes('1080p')) score += 30;
    else if (title.includes('720p')) score += 20;
    else if (title.includes('480p')) score += 10;
    
    const seedMatch = title.match(/👤\s*(\d+)/);
    if (seedMatch) {
        score += Math.min(parseInt(seedMatch[1]), 100);
    }
    
    return score;
}

// ============================================================================
// KITSU API INTEGRATION
// ============================================================================

async function fetchKitsuAPI(endpoint) {
    return new Promise((resolve) => {
        const url = `https://kitsu.io/api/edge/${endpoint}`;
        
        https.get(url, {
            headers: {
                'Accept': 'application/vnd.api+json',
                'Content-Type': 'application/vnd.api+json'
            }
        }, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try {
                    const parsed = JSON.parse(data);
                    resolve(parsed);
                } catch (e) {
                    console.error('Kitsu API parse error:', e.message);
                    resolve({ data: [] });
                }
            });
        }).on('error', (err) => {
            console.error('Kitsu API error:', err.message);
            resolve({ data: [] });
        });
    });
}

function kitsuToMeta(item) {
    const attrs = item.attributes;
    
    return {
        id: `kitsu:${item.id}`,
        type: 'series',
        name: attrs.canonicalTitle || attrs.titles?.en || 'Unknown',
        poster: attrs.posterImage?.large || attrs.posterImage?.original,
        background: attrs.coverImage?.large || attrs.coverImage?.original,
        description: attrs.synopsis || attrs.description,
        releaseInfo: attrs.startDate,
        imdbRating: attrs.averageRating ? (attrs.averageRating / 10).toFixed(1) : undefined,
        genres: attrs.categories || []
    };
}

// ============================================================================
// CATALOG HANDLERS
// ============================================================================

builder.defineCatalogHandler(async (args) => {
    console.log('Catalog request:', args);
    
    try {
        let endpoint;
        
        switch (args.id) {
            case 'anime-airing':
                // Currently airing anime, sorted by popularity
                endpoint = 'anime?filter[status]=current&sort=-userCount&page[limit]=20&page[offset]=' + (args.extra.skip || 0);
                break;
                
            case 'anime-popular':
                // All-time popular anime
                endpoint = 'anime?sort=-userCount&page[limit]=20&page[offset]=' + (args.extra.skip || 0);
                break;
                
            case 'anime-upcoming':
                // Upcoming anime
                endpoint = 'anime?filter[status]=upcoming&sort=-userCount&page[limit]=20&page[offset]=' + (args.extra.skip || 0);
                break;
                
            default:
                return { metas: [] };
        }
        
        // Add search if provided
        if (args.extra.search) {
            endpoint = `anime?filter[text]=${encodeURIComponent(args.extra.search)}&page[limit]=20&page[offset]=${args.extra.skip || 0}`;
        }
        
        const result = await fetchKitsuAPI(endpoint);
        const metas = result.data.map(kitsuToMeta);
        
        console.log(`Returning ${metas.length} catalog items`);
        
        return { metas };
        
    } catch (error) {
        console.error('Catalog error:', error);
        return { metas: [] };
    }
});

// ============================================================================
// META HANDLER
// ============================================================================

builder.defineMetaHandler(async (args) => {
    console.log('Meta request:', args);
    
    try {
        if (!args.id.startsWith('kitsu:')) {
            return { meta: null };
        }
        
        const kitsuId = args.id.replace('kitsu:', '');
        const result = await fetchKitsuAPI(`anime/${kitsuId}`);
        
        if (!result.data) {
            return { meta: null };
        }
        
        const meta = kitsuToMeta(result.data);
        
        // Fetch episodes
        const episodesResult = await fetchKitsuAPI(`anime/${kitsuId}/episodes?page[limit]=1000`);
        
        if (episodesResult.data && episodesResult.data.length > 0) {
            meta.videos = episodesResult.data.map(ep => {
                const epAttrs = ep.attributes;
                return {
                    id: `kitsu:${kitsuId}:${ep.id}`,
                    title: epAttrs.canonicalTitle || `Episode ${epAttrs.number}`,
                    season: epAttrs.seasonNumber || 1,
                    episode: epAttrs.number,
                    released: epAttrs.airdate,
                    thumbnail: epAttrs.thumbnail?.original
                };
            });
        }
        
        console.log(`Returning meta with ${meta.videos?.length || 0} episodes`);
        
        return { meta };
        
    } catch (error) {
        console.error('Meta error:', error);
        return { meta: null };
    }
});

// ============================================================================
// STREAM HANDLER (WITH DUB SORTING)
// ============================================================================

async function fetchFromTorrentio(type, id) {
    return new Promise((resolve) => {
        // Try to convert Kitsu ID to something Torrentio can use
        // This is a limitation - Torrentio uses IMDB/TMDB IDs
        // For now, we'll return empty and suggest manual search
        
        const url = `https://torrentio.strem.fun/stream/${type}/${id}.json`;
        
        console.log(`Attempting Torrentio: ${url}`);
        
        https.get(url, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try {
                    const parsed = JSON.parse(data);
                    resolve(parsed.streams || []);
                } catch (e) {
                    resolve([]);
                }
            });
        }).on('error', () => resolve([]));
    });
}

builder.defineStreamHandler(async (args) => {
    console.log('Stream request:', args);
    
    try {
        // Fetch streams
        let streams = await fetchFromTorrentio(args.type, args.id);
        
        // If Kitsu ID, provide helpful message
        if (args.id.startsWith('kitsu:')) {
            // For Kitsu IDs, we can't directly fetch from Torrentio
            // Provide search suggestion
            return {
                streams: [{
                    name: '💡 TIP',
                    title: 'This anime uses Kitsu ID. For best results, also install Torrentio addon and it will show streams here.',
                    url: '#'
                }, {
                    name: '🔍 SEARCH',
                    title: 'Or search for this anime on Stremio to find the IMDB version with streams.',
                    url: '#'
                }]
            };
        }
        
        if (streams.length === 0) {
            return {
                streams: [{
                    name: '⚠️ No Streams',
                    title: 'No streams found. Install Torrentio addon for streams.',
                    url: '#'
                }]
            };
        }
        
        // Score and sort
        const scored = streams.map(s => ({
            ...s,
            _score: scoreStream(s)
        }));
        
        scored.sort((a, b) => b._score - a._score);
        
        // Check for dubs
        const hasDubs = scored.some(s => isDubbed(s.title || s.name || ''));
        const dubCount = scored.filter(s => isDubbed(s.title || s.name || '')).length;
        
        // Build result
        const result = [];
        
        if (hasDubs) {
            result.push({
                name: `✅ ${dubCount} DUBBED`,
                title: `${dubCount} dubbed version${dubCount > 1 ? 's' : ''} available`,
                url: '#'
            });
        } else {
            result.push({
                name: '⚠️ NO DUBS',
                title: 'No dubbed versions found',
                url: '#'
            });
        }
        
        result.push({
            name: '━━━━━━━━━━━━━━',
            title: '🔊 = Dubbed | 📝 = Subbed',
            url: '#'
        });
        
        scored.forEach(stream => {
            const { _score, ...clean } = stream;
            const isDub = isDubbed(clean.title || clean.name || '');
            
            if (clean.name && !clean.name.startsWith('🔊') && !clean.name.startsWith('📝')) {
                clean.name = (isDub ? '🔊 ' : '📝 ') + clean.name;
            }
            
            result.push(clean);
        });
        
        return { streams: result };
        
    } catch (error) {
        console.error('Stream error:', error);
        return {
            streams: [{
                name: '❌ Error',
                title: error.message,
                url: '#'
            }]
        };
    }
});

// ============================================================================
// SERVER
// ============================================================================

module.exports = builder.getInterface();

if (require.main === module) {
    const port = process.env.PORT || 7000;
    serveHTTP(module.exports, { port });
    console.log('━'.repeat(70));
    console.log('🎌 DUBFINDER - COMPLETE ANIME ADD-ON');
    console.log('━'.repeat(70));
    console.log(`✅ Running on port ${port}`);
    console.log(`📦 Install: http://127.0.0.1:${port}/manifest.json`);
    console.log('');
    console.log('FEATURES:');
    console.log('  📺 Browse catalogs:');
    console.log('     🔥 Popular Airing - Currently trending anime');
    console.log('     ⭐ All-Time Popular - Classics and favorites');
    console.log('     🆕 New Seasons - Upcoming releases');
    console.log('  🔍 Search anime');
    console.log('  🔊 Dubbed streams sorted first');
    console.log('  ⚠️  Warnings when no dubs available');
    console.log('━'.repeat(70));
}
