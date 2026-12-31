# Custom Background Music

By default, this project uses a built-in **Web Audio API cinematic ambient piano & warm string pad synthesizer** (`src/utils/romanticAudio.js`), so the experience works immediately with zero external downloads and no broken audio links.

If you would like to use your own royalty-free cinematic romantic instrumental MP3 track:

1. Place your `.mp3` file in this folder (for example: `romantic-theme.mp3`).
2. Open `src/config/siteConfig.js`.
3. Import your track at the top of the file:
   ```js
   import customTrack from '../assets/music/romantic-theme.mp3';
   ```
4. Set `audio.customTrackUrl` to `customTrack`.

The floating Music Player will seamlessly play, pause, mute, unmute, fade, and adjust the volume of your custom MP3 file — and only after the visitor clicks the first interaction button.
