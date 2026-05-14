# Waon (和音)

*A quiet fullscreen space for lofi listening, focus, and atmosphere.*

Waon is a one-page music web app built around calm interaction.  
Open the page, press play, drift through immersive background scenes, and stay with the music.

It is designed to feel soft, minimal, and cinematic rather than busy or app-like.

## Highlights

- Fullscreen-style lofi experience with changing illustrated backgrounds
- Click the empty stage to shuffle the scene at random
- Minimal YouTube-based player with custom controls
- Paste your own YouTube URL for temporary personal listening
- Built-in 25/5 Pomodoro timer that pauses music during breaks
- Small fullscreen button for a more immersive browser experience

## Experience

Waon keeps the interface intentionally light:

- one page
- no navigation
- no feature clutter
- soft motion
- calm spacing

The result is closer to a mood space than a traditional music dashboard.

## Tech Stack

- React
- Vite
- Tailwind CSS
- YouTube IFrame API
- React Icons
- Vitest + Testing Library

## Getting Started

```bash
npm install
npm run dev
```

Open the local Vite URL shown in the terminal.

## Available Scripts

```bash
npm run dev
npm run build
npm run preview
npm run test -- --run
```

## Project Structure

```text
src/
  components/
    FocusTimer.jsx
    FullscreenButton.jsx
    RainScene.jsx
    SakuraLayer.jsx
    WaonLogo.jsx
    YouTubePlayer.jsx
  lib/
    backgrounds.js
    tracks.js
    youtube.js
    youtubeUrl.js
  App.jsx
  index.css
  main.jsx

public/
  backgrounds/
  waon.png
```

## Notes

### Custom YouTube URL

Use the `Custom URL` control to temporarily play your own YouTube link.

- Supports common `youtube.com` and `youtu.be` formats
- Does not permanently replace the default Waon playlist
- You can return anytime with `Waon Playlist`

### Background Interaction

- Clicking the empty background changes the current scene
- Clicking player controls or utility controls does not change the scene

### Fullscreen

Use the small top-right button to enter or exit browser fullscreen mode.

## Status

Waon is currently a curated personal-focus project with a strong visual mood and a deliberately minimal feature set.

## License

No license has been added yet.
