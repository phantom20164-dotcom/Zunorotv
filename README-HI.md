# ZUNORO — Video catalogue/player foundation

## Ab tak kya kaam karta hai
- Home, Downloads aur Account navigation.
- Admin-managed static `catalogue.json` se title cards load hote hain.
- Har title par Watch, Details aur Save actions.
- HTTPS direct media URL (`playbackUrl`) ho to browser ke native video player se playback attempt hota hai.
- HTTPS TeraBox share page (`shareUrl`) ho to provider page open karne ka option dikhta hai.
- Share page ko direct stream nahi maana gaya; TeraBox share links se in-app playback guaranteed nahi hai.
- Public upload feature nahi hai.

## Catalogue entry format
```json
[
  {
    "id": "title-001",
    "title": "Example title",
    "type": "Anime",
    "year": "2026",
    "description": "A short description.",
    "poster": "https://example.com/poster.jpg",
    "shareUrl": "https://terabox.com/s/...",
    "playbackUrl": "https://cdn.example.com/authorized-video.mp4"
  }
]
```
`shareUrl` and `playbackUrl` are optional. Use only content you own or are authorized to distribute. Do not put passwords, OTPs, cookies, or private account tokens in this file. Direct playback works only when the provider explicitly supplies an authorized HTTPS media URL and permits browser playback. Native browser playback may not support every format (for example, HLS is not supported consistently without a compatible player library).

## Important: not yet implemented
- TeraBox account login/OAuth and multi-account synchronization.
- Secure admin authentication and shared database.
- Automatic TeraBox file listing or share-link resolution.
- Guaranteed in-app playback from TeraBox share pages.

These require a supported provider authorization method and server-side credentials. A static front-end cannot safely store creator passwords or API secrets.

## Build
Node.js 20+ ke saath `npm run build:web`. Output `www/` folder mein aayega.

Yeh web/source ZIP hai, Android APK nahi. Build validation live TeraBox playback ya production hosting ko certify nahi karti.
