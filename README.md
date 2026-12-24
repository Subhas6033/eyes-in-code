# Blink Studio
 
This edition uses the original Blink Studio black and lime theme. Portraits start with white symbols on black. Use Style to choose Face or Eyes and Fine, Medium or Large symbols. Adjust Density for an intermediate size. Reset restores the defaults.

Create animated symbol portraits from a photo or camera. The included sample is AI-generated. Portraits, facial landmarks and imported audio are processed in the browser.

## Start locally

Run the following command in the extracted folder and open http://localhost:8080 in a recent desktop Chrome or Edge browser.

```sh
python3 -m http.server 8080
```

Use localhost or HTTPS. Opening index.html directly can prevent the browser from reading the sample canvas. No npm install or API key is required.

## Create a clip

1. Upload or drop a clear, front-facing JPEG, PNG, WebP or AVIF with both eyes visible. The limit is 32 MB and 50 megapixels. The detector uses one face per photo. Couple adds a second photo with the same blink timing. Use landscape for a pair.
2. Choose Math, Binary, ASCII, Hearts, Code or Custom. Type a name or a personal symbol set in Custom. Hearts sets a warm pink color. Code starts a typing reveal. Adjust density, brightness, contrast and both colors. Scroll down in Style to switch between Face and Eyes and edit a dedication.
3. Select the 9:16 Reel frame for a vertical captioned clip. Square, 4:5 and landscape frames are also available. Suggest caption uses the browser's LanguageModel if already available. Otherwise the label identifies the editable preset.
4. In Motion, select Classic, Matrix rain, Particles or Developer love. Choose natural timing with occasional double blinks, regular, double, left or right wink, or still. Adjust timing, eyelid speed and scale. Left and right refer to the screen. Click the portrait to test a blink. Choose a pattern to include it in a video.
5. Audio accepts your local file. Set the start offset and volume. The Motion clip length determines the end. Beat sync uses energy peaks to trigger blinks and a subtle scale pulse. It also advances the rain reveal on peaks. Sparse or highly compressed tracks may need manual timing.
6. Space toggles playback. Scrub the timeline to pick a PNG frame. In camera mode movement comes from the live feed. Stop the camera to animate and export the last successfully detected frame. Tracking speed depends on the device.

## Export

| Format | Output |
| --- | --- |
| MP4 | Silent H.264, 15, 24 or 30 fps |
| WebM | VP8, with Opus when a track is loaded |
| GIF | First six seconds or less, 10 fps, 360 px short edge |
| PNG | Current still frame |

HD, Full HD and 4K set the short edge to 720, 1080 or 2160 pixels. Landscape 4K is 3840 × 2160. Select 2–30 seconds in Motion. Encoding runs in memory. If your browser lacks the selected codec or runs low on memory, try a smaller resolution, shorter clip or another format. Keep the tab open during rendering.

## Project files

- index.html contains the editor, guide and dialogs. style.css controls the responsive layout.
- script.js manages controls, playback, camera, audio analysis and captions.
- portrait.js performs detection, face cropping, symbol sampling and animation. Only the sample uses cached landmark coordinates.
- export.js renders frames, encodes audio and video and builds downloads.
- vendor.js contains the supplied offline face-api models, TensorFlow runtime and MP4/WebM muxers. gif.js contains gifenc. LICENSES.txt covers gifenc and Lucide icons.
- sample.png supplies the demo. Keep all runtime files together.

## Deploy

Run `node build.mjs` and publish `dist`. For a standalone Netlify site set the build command to `node build.mjs` and publish directory to `dist`.

To integrate with the existing repository, copy the frontend files, sample, licenses and build.mjs into its root. Preserve the existing package files, netlify.toml, functions and environment settings. This standalone package includes no tracking code. The supplied project references visitor-tracker and save-visit, but their implementations were absent. Check the production analytics notice, data handling and function deployment separately before publishing.
