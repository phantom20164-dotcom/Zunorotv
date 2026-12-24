
/* ZUNORO TV - API CONFIGURATION */

window.ZUNORO_CONFIG = Object.freeze({
  appName: "ZUNORO TV",

  api: "https://zunoro-tv-server-rose.vercel.app",

  endpoints: Object.freeze({
    youtubeSearch: "/api/youtube/search",
    movieboxSearch: "/api/moviebox/search",
    movieboxDetails: "/api/moviebox/details",
    movieboxStream: "/api/moviebox/stream"
  }),

  requestTimeout: 20000,
  maxSearchResults: 12,
  debug: false
});
