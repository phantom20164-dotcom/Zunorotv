
/* =====================================
   ZUNORO TV - MAIN SERVER CONFIGURATION
   ===================================== */

window.ZUNORO_CONFIG = Object.freeze({

  appName: "ZUNORO TV",

  api: "https://zunoro-tv-server-rose.vercel.app",

  endpoints: Object.freeze({

    youtubeSearch: "/api/youtube/search",

    movieboxSearch: "/api/moviebox/search",

    movieboxDetails: "/api/moviebox/details",

    movieboxStream: "/api/moviebox/stream"

  }),

  requestTimeout: 15000,

  maxSearchResults: 12,

  debug: false

});
