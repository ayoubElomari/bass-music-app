<img src="assets/images/branding/icon.png" alt="Bass icon" width="96">

# Bass

A music app for the phone, written in React Native with Expo. I built it on my own in late 2024. It ran on my phone, and I stopped before it could fetch music from anywhere: the way to do that, something like yt-dlp, wasn't really clean.

## What works

- Home, search, playlists and profile pages, with a custom tab bar and page transitions
- A song player with play, pause, next, previous, a queue and playlists
- A seek bar you hold and drag, with haptic feedback
- Playback that keeps going in the background

## What was never built

Downloading songs, searching YouTube, accounts and a database. The search bar and the profile page are there as interface only.

## Running it

```
npm install
npx expo start
```

The demo songs and cover art were other people's work, so they are not in this repository and the app's own icon stands in for covers. To hear anything, point the `source` fields in `client/json data/allSongs.json` at audio files of your own.

It targets Expo SDK 52, and I have not run it recently.

## Credits

The animated page transition and the haptics hook start from published articles, linked at the top of [JsStack.tsx](components/Animated%20navigation/JsStack.tsx) and [useHaptics.tsx](hooks/useHaptics.tsx).
