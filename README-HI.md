# ZUNORO — Updated Web Project

## Is package mein kya badla hai
- Home, Downloads aur Account ke alawa koi bottom navigation nahi.
- Shorts aur Songs pages/options hata diye gaye hain.
- Purana YouTube search/player/API code active app se hata diya gaya hai.
- Public upload/social-studio scripts active web build se hata diye gaye hain.
- Home ab endless Loading nahi dikhata; catalogue na hone par clear status dikhata hai.
- Saved collection is device ke browser storage mein rahega.

## Catalogue format
`catalogue.json` mein admin-managed titles add kiye ja sakte hain. Example:
```json
[
  {"id":"title-001","title":"Example title","type":"Anime","year":"2026","poster":"https://example.com/poster.jpg"}
]
```
Abhi file empty hai. App users ke liye upload feature nahi hai.

## Important: TeraBox status
TeraBox login, share-link resolution, streaming aur server/database integration is package mein abhi implement nahi hai. Isliye app abhi real videos play nahi karega. Iske liye authorized TeraBox API/access method aur test share link chahiye. Private API, cookies ya access-control bypass use nahi kiya gaya.

## Build
Node.js 20+ ke saath `npm run build:web`. Output `www/` folder mein aayega.

Yeh web/source ZIP hai, Android APK nahi. Live hosting aur Android device playback alag se test karna hoga.
