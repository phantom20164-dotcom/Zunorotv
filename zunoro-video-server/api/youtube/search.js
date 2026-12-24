// ZUNORO TV - YouTube Video Search API
// Vercel Serverless Function

const YOUTUBE_API = 'https://www.googleapis.com/youtube/v3';

function response(res, status, data) {
  res.setHeader(
    'Content-Type',
    'application/json; charset=utf-8'
  );

  res.setHeader('Vary', 'Origin');

  if (status === 200) {
    res.setHeader(
      'Cache-Control',
      'public, s-maxage=60, stale-while-revalidate=300'
    );
  } else {
    res.setHeader('Cache-Control', 'no-store');
  }

  return res.status(status).json(data);
}

module.exports = async function handler(req, res) {
  const origin = req.headers.origin || '';

  const allowedOrigins = (
    process.env.ALLOWED_ORIGINS || '*'
  )
    .split(',')
    .map(value => value.trim())
    .filter(Boolean);

  const permitted =
    allowedOrigins.includes('*') ||
    allowedOrigins.includes(origin);

  if (permitted && origin) {
    res.setHeader(
      'Access-Control-Allow-Origin',
      allowedOrigins.includes('*') ? '*' : origin
    );
  }

  res.setHeader(
    'Access-Control-Allow-Methods',
    'GET, OPTIONS'
  );

  res.setHeader(
    'Access-Control-Allow-Headers',
    'Content-Type'
  );

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'GET') {
    return response(res, 405, {
      success: false,
      error: 'Method not allowed'
    });
  }

  if (!permitted) {
    return response(res, 403, {
      success: false,
      error: 'Origin not allowed'
    });
  }

  const apiKey = process.env.YOUTUBE_API_KEY;

  if (!apiKey) {
    return response(res, 503, {
      success: false,
      error: 'YOUTUBE_API_KEY is not configured.'
    });
  }

  const query = String(req.query.q || '').trim();

  if (!query) {
    return response(res, 400, {
      success: false,
      error: 'Search query is required.'
    });
  }

  if (query.length > 120) {
    return response(res, 400, {
      success: false,
      error: 'Search query is too long.'
    });
  }

  const maxResults = Math.min(
    25,
    Math.max(1, Number(req.query.maxResults) || 12)
  );

  try {
    const searchParams = new URLSearchParams({
      key: apiKey,
      part: 'snippet',
      type: 'video',
      q: query,
      maxResults: String(maxResults),
      videoEmbeddable: 'true',
      safeSearch: 'moderate'
    });

    if (req.query.pageToken) {
      searchParams.set(
        'pageToken',
        String(req.query.pageToken)
      );
    }

    const searchResponse = await fetch(
      `${YOUTUBE_API}/search?${searchParams}`
    );

    const searchData = await searchResponse.json();

    if (!searchResponse.ok) {
      return response(res, searchResponse.status, {
        success: false,
        error: 'YouTube search failed.',
        details:
          searchData.error?.message || 'YouTube API error'
      });
    }

    const videoIds = (searchData.items || [])
      .map(item => item.id?.videoId)
      .filter(Boolean);

    let videoDetails = {};

    if (videoIds.length > 0) {
      const detailsParams = new URLSearchParams({
        key: apiKey,
        part: 'statistics,contentDetails,status',
        id: videoIds.join(',')
      });

      const detailsResponse = await fetch(
        `${YOUTUBE_API}/videos?${detailsParams}`
      );

      if (detailsResponse.ok) {
        const detailsData = await detailsResponse.json();

        for (const video of detailsData.items || []) {
          videoDetails[video.id] = video;
        }
      }
    }

    const items = (searchData.items || [])
      .map(item => {
        const videoId = item.id?.videoId;

        if (!videoId) return null;

        const details = videoDetails[videoId] || {};
        const snippet = item.snippet || {};

        return {
          platform: 'youtube',

          videoId,

          title: snippet.title || '',

          channelTitle: snippet.channelTitle || '',

          description: snippet.description || '',

          publishedAt: snippet.publishedAt || '',

          thumbnail:
            snippet.thumbnails?.high?.url ||
            snippet.thumbnails?.medium?.url ||
            snippet.thumbnails?.default?.url ||
            '',

          views: details.statistics?.viewCount ?? null,

          likes: details.statistics?.likeCount ?? null,

          comments: details.statistics?.commentCount ?? null,

          duration:
            details.contentDetails?.duration || null,

          embeddable:
            details.status?.embeddable ?? true,

          embedUrl:
            `https://www.youtube.com/embed/${encodeURIComponent(videoId)}`,

          sourceUrl:
            `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`
        };
      })
      .filter(Boolean);

    return response(res, 200, {
      success: true,
      platform: 'youtube',
      query,
      items,
      nextPageToken:
        searchData.nextPageToken || null,
      totalResults:
        searchData.pageInfo?.totalResults ?? 0
    });

  } catch (error) {
    return response(res, 500, {
      success: false,
      error: 'Server error while contacting YouTube.'
    });
  }
};
