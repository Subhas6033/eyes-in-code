<div align="center">

# ± Blink Studio

### Where Mathematics Meets Human Expression

Transform ordinary portraits into animated mathematical symbol art using computer vision, creative coding, and real-time graphics rendering.

<br />

![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css&logoColor=white)
![TensorFlow.js](https://img.shields.io/badge/TensorFlow.js-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white)

![Canvas](https://img.shields.io/badge/HTML5_Canvas-000000?style=flat-square)
![Computer Vision](https://img.shields.io/badge/Computer_Vision-8A2BE2?style=flat-square)
![WebCodecs](https://img.shields.io/badge/WebCodecs_API-4285F4?style=flat-square)
![Offline](https://img.shields.io/badge/Offline-Supported-22C55E?style=flat-square)
![Privacy](https://img.shields.io/badge/Processing-Client_Side-10B981?style=flat-square)
![Resolution](https://img.shields.io/badge/Export-Full_HD-DC2626?style=flat-square)

<br />

[Upcoming Features](#upcoming-features) •
[Features](#features) •
[Getting Started](#getting-started) •
[Architecture](#system-architecture) •
[How It Works](#how-it-works) •
[Video Export](#video-export) •
[Contributing](#contributing)

<br />

> _"I couldn't capture her soul, so I coded her eyes."_

</div>

---

## Upcoming Features

These features are planned for future releases. The [current features](#features) are available today.

| Feature | What you’ll be able to do |
| --- | --- |
| **Custom Name Portraits** | Turn the letters of a name or a short message into the symbols that form a face. |
| **Romantic Mode** | Create a portrait with heart symbols, warm colors, and a personal dedication. |
| **Couple Mode** | Combine two portraits in a split frame and coordinate their blinks. |
| **Developer Love Mode** | Start with a typing animation and reveal the portrait as the last line of code appears. |
| **Custom Colors** | Choose separate colors for the symbols and background. |
| **Matrix Rain** | Reveal the eyes through falling columns of characters. |
| **Particle Animations** | Watch scattered symbols assemble into a portrait and drift apart again. |
| **Natural Blinking** | Vary the time between blinks and add occasional double blinks. |
| **Wink Animations** | Trigger a wink with the left or right eye. |
| **Live Camera** | Turn a webcam feed into symbol art that follows your movements. |
| **Music Integration** | Add a soundtrack, trim it to the clip, and adjust the volume. |
| **Beat Synchronization** | Time blinks and portrait reveals to the music. |
| **AI Caption Generator** | Generate and edit captions that match the mood of your portrait. |
| **Instagram Reel Templates** | Frame a portrait and caption together in a vertical 9:16 layout. |
| **GIF Export** | Save a short blinking loop as an animated GIF. |
| **4K Video Export** | Render and export widescreen portraits at 3840 × 2160 directly in the app. |

See the [full roadmap](#future-roadmap) for the development checklist.

---

## Overview

**Blink Studio** is a browser-based creative coding application that transforms static photographs into animated portraits composed entirely of mathematical symbols.

The application combines machine learning, facial landmark detection, computational geometry, image processing, and real-time canvas rendering to recreate human expressions through mathematical characters.

Using a single photograph, Blink Studio automatically detects facial features, extracts eye coordinates, generates a mathematical representation of the portrait, and simulates continuous blinking animations.

The entire application runs locally within the browser, including machine learning inference, image processing, animation rendering, and video encoding.

No backend server, external API, account registration, or image upload is required.

---

## Table of Contents

- [Upcoming Features](#upcoming-features)
- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Usage Guide](#usage-guide)
- [System Architecture](#system-architecture)
- [How It Works](#how-it-works)
- [Mathematical Foundations](#mathematical-foundations)
- [Blink Animation Engine](#blink-animation-engine)
- [Video Export](#video-export)
- [Performance Optimizations](#performance-optimizations)
- [Privacy and Security](#privacy-and-security)
- [Configuration and Customization](#configuration-and-customization)
- [Core Functions](#core-functions)
- [Browser Compatibility](#browser-compatibility)
- [Troubleshooting](#troubleshooting)
- [Known Limitations](#known-limitations)
- [Future Roadmap](#future-roadmap)
- [Contributing](#contributing)
- [Acknowledgements](#acknowledgements)
- [License](#license)
- [Author](#author)

---

## Features

### AI-Powered Facial Detection

- Automatic face detection using Tiny Face Detector.
- Facial landmark extraction using a 68-point landmark model.
- Automatic left and right eye localization.
- Facial boundary extraction using jaw landmarks.
- Multiple detection input sizes.
- Automatic eye orientation calculation.
- Local machine learning inference.
- Embedded neural network weights.

### Mathematical Portrait Generation

- Pixel-to-symbol transformation.
- Adaptive brightness normalization.
- Mathematical character mapping.
- Dynamic character opacity.
- Adjustable symbol density.
- Deterministic character placement.
- Pure black background.
- Monochromatic portrait rendering.
- Facial region masking.

### Mathematical Character Set

| Symbol | Representation |
| :----: | -------------- |
|  `+`   | Addition       |
|  `−`   | Subtraction    |
|  `×`   | Multiplication |
|  `÷`   | Division       |
|  `=`   | Equality       |
|  `±`   | Plus or minus  |
|  `√`   | Square root    |
|  `π`   | Pi             |
|  `∑`   | Summation      |
|  `∞`   | Infinity       |

### Real-Time Animation

- Continuous automatic blinking.
- Configurable blinking intervals.
- Manual blink triggering.
- Smooth eyelid closing and reopening.
- Independent eye geometry.
- Dynamic eyelid shading.
- Simulated eyelash shadows.
- Eyelid crease simulation.
- Pause and resume functionality.
- Fullscreen animation preview.

### Rendering Modes

| Mode | Description                                              |
| ---- | -------------------------------------------------------- |
| Eyes | Focused widescreen representation of both eyes           |
| Face | Mathematical portrait using an estimated facial boundary |

### Video Export

- MP4 video generation.
- WebM video generation.
- Full HD widescreen export.
- Frame-by-frame video encoding.
- H.264 and VP8 codec support.
- 30 FPS output.
- Automatic resolution fallback.
- Automatic format fallback.
- Export progress indication.
- Blank-frame detection.
- Blink visibility verification.
- Exported video preview.
- Local video download.

### Privacy and Offline Support

- Client-side image processing.
- Embedded machine learning models.
- No external inference APIs.
- No backend dependency.
- No authentication requirements.
- No application database.
- Offline execution after obtaining the project files.

---

## Technology Stack

| Technology            | Purpose                                       |
| --------------------- | --------------------------------------------- |
| HTML5                 | Application structure and semantic elements   |
| CSS3                  | Responsive layout and interface styling       |
| Vanilla JavaScript    | Application logic and state management        |
| HTML5 Canvas API      | Image processing and graphical rendering      |
| TensorFlow.js         | Machine learning execution                    |
| face-api              | Face detection and facial landmark extraction |
| Tiny Face Detector    | Lightweight face localization                 |
| Face Landmark 68 Net  | Facial feature coordinate extraction          |
| WebCodecs API         | Frame-by-frame video encoding                 |
| MP4 Muxer             | MP4 container generation                      |
| WebM Muxer            | WebM container generation                     |
| Path2D API            | Facial boundary construction                  |
| requestAnimationFrame | Animation scheduling                          |
| Fullscreen API        | Immersive preview                             |
| Blob API              | Local video file generation                   |
| Object URL API        | Temporary image and video references          |
| Typed Arrays          | Pixel and video frame manipulation            |

---

## Getting Started

### Prerequisites

- A modern browser with JavaScript enabled.
- HTML5 Canvas support.
- WebCodecs support for video export.
- A clear, front-facing portrait photograph.
- Python 3 if you want to run a local development server.

Desktop Google Chrome or Microsoft Edge is recommended for testing video export.

### 1. Clone the Repository

```bash
git clone https://github.com/Subhas6033/blink-studio.git
```

### 2. Navigate to the Project

```bash
cd blink-studio
```

### 3. Run the Application

#### Option A — Direct Browser Execution

Open the `index.html` file in your browser.

On Ubuntu:

```bash
xdg-open index.html
```

#### Option B — Python HTTP Server

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Open the following address:

```text
http://localhost:8000
```

#### Option C — VS Code Live Server

1. Open the project in Visual Studio Code.
2. Install the Live Server extension.
3. Right-click `index.html`.
4. Select **Open with Live Server**.

### Installation Requirements

The application includes its runtime dependencies and neural network weights inside the JavaScript bundle.

You do not need to install npm packages, configure environment variables, generate API keys, or connect a database.

---

## Project Structure

```text
blink-studio/
├── index.html
├── style.css
├── script.js
└── README.md
```

### File Responsibilities

| File         | Responsibility                                                               |
| ------------ | ---------------------------------------------------------------------------- |
| `index.html` | Application interface, image input, controls, canvas, and video preview      |
| `style.css`  | Responsive styling, typography, layout, and fullscreen presentation          |
| `script.js`  | Machine learning, image processing, animation, rendering, and video encoding |
| `README.md`  | Project documentation and development instructions                           |

### JavaScript Organization

The JavaScript file contains the following logical sections:

```text
script.js
├── Application state
├── Canvas initialization
├── Machine learning initialization
├── Face detection
├── Image validation
├── Facial landmark extraction
├── Coordinate transformation
├── Facial mask generation
├── Brightness calculation
├── Mathematical symbol rendering
├── Eye geometry calculation
├── Eyelid animation
├── Animation scheduling
├── User interaction
├── Video encoding
├── Video verification
├── Download management
├── Bundled dependencies
└── Embedded neural network weights
```

> The relatively large size of `script.js` is intentional. It contains bundled third-party libraries and embedded machine learning model parameters to support offline execution.

---

## Usage Guide

### Step 1 — Choose a Portrait

Click **Choose portrait** and select an image from your device.

### Supported Image Formats

| Format | Supported |
| ------ | :-------: |
| JPEG   |    ✅     |
| JPG    |    ✅     |
| PNG    |    ✅     |
| WebP   |    ✅     |
| AVIF   |    ✅     |
| GIF    |    ❌     |
| SVG    |    ❌     |
| BMP    |    ❌     |

Image decoding also depends on the browser's native format support.

### Image Restrictions

| Property                  | Maximum       |
| ------------------------- | ------------- |
| File size                 | 32 MiB        |
| Image resolution          | 50 megapixels |
| Faces processed per image | 1             |

### Step 2 — Automatic Detection

After selecting an image, Blink Studio automatically performs the following operations:

1. Validates the image format.
2. Checks the file size.
3. Decodes the photograph.
4. Validates the image resolution.
5. Initializes the machine learning models.
6. Detects a face.
7. Extracts facial landmarks.
8. Identifies both eyes.
9. Generates the facial mask.
10. Converts the image into mathematical symbols.
11. Starts the blinking animation.

### Step 3 — Customize the Animation

| Control        | Available Options       | Default   |
| -------------- | ----------------------- | --------- |
| Crop           | Eyes, Face              | Eyes      |
| Blink interval | 1s, 2s, 3s, 4s, 5s, 8s  | 3s        |
| Symbol size    | Fine, Medium, Large     | Medium    |
| Export format  | MP4, WebM               | MP4       |
| Animation      | Pause, Resume           | Running   |
| Manual blink   | Blink now, Canvas click | Available |
| Display        | Normal, Fullscreen      | Normal    |

### Step 4 — Export the Animation

1. Choose your preferred rendering mode.
2. Select the blinking interval.
3. Choose the symbol size.
4. Select MP4 or WebM.
5. Click **Export video**.
6. Wait for encoding and verification.
7. Preview the generated video.
8. Download the verified file.

### Recommended Settings

| Use Case                | Crop | Symbols | Interval  |
| ----------------------- | ---- | ------- | --------- |
| Cinematic eye animation | Eyes | Fine    | 3 seconds |
| Mathematical art        | Eyes | Large   | 4 seconds |
| Detailed portrait       | Face | Fine    | 3 seconds |
| Social media clip       | Eyes | Medium  | 2 seconds |
| Project demonstration   | Eyes | Medium  | 3 seconds |

---

## System Architecture

Blink Studio follows a client-side processing architecture where the browser handles every stage of the application.

```mermaid
flowchart TD
    A[Select Portrait] --> B[Image Validation]
    B --> C[Image Decoder]
    C --> D[Load Embedded Models]

    D --> E[Tiny Face Detector]
    E --> F[68 Facial Landmarks]

    F --> G[Eye Geometry]
    F --> H[Facial Mask]

    G --> I[Coordinate Transformation]
    H --> I

    I --> J[Brightness Sampling]
    J --> K[Symbol Mapping]
    K --> L[Cached Portrait]

    L --> M[Blink Animation]
    M --> N[Live Canvas Preview]

    N --> O[Video Export]
    O --> P[WebCodecs Encoder]

    P --> Q[MP4 Muxer]
    P --> R[WebM Muxer]

    Q --> S[Video Verification]
    R --> S

    S --> T[Preview and Download]
```

### Processing Layers

| Layer        | Responsibility                            |
| ------------ | ----------------------------------------- |
| Presentation | HTML interface and CSS styling            |
| Input        | File selection and validation             |
| Inference    | Face detection and landmark extraction    |
| Geometry     | Eye orientation and facial boundaries     |
| Rendering    | Brightness sampling and symbol generation |
| Animation    | Eyelid movement and timing                |
| Encoding     | Video frame generation and compression    |
| Verification | Playback and sampled frame validation     |
| Output       | Preview and file download                 |

---

## How It Works

### 1. Machine Learning Initialization

Blink Studio initializes TensorFlow.js using its CPU backend.

```javascript
const tf = faceapi.tf;

await tf.setBackend("cpu");
await tf.ready();
```

Two neural network models are initialized.

| Model               | Responsibility                         |
| ------------------- | -------------------------------------- |
| `tinyFaceDetector`  | Detect the face within the photograph  |
| `faceLandmark68Net` | Extract 68 facial landmark coordinates |

The model weights are embedded inside the application as Base64-encoded data.

```javascript
const [encoded, specs] = weights[name];

const data = Uint8Array.from(atob(encoded), (character) =>
  character.charCodeAt(0),
);

net.loadFromWeightMap(tf.io.decodeWeights(data.buffer, specs));
```

This allows the application to initialize its models without downloading separate model files at runtime.

### 2. Multi-Scale Face Detection

The application attempts face detection at multiple input sizes.

```javascript
for (const inputSize of [512, 320, 608]) {
  const options = new faceapi.TinyFaceDetectorOptions({
    inputSize,
    scoreThreshold: 0.32,
  });

  const result = await faceapi
    .detectSingleFace(img, options)
    .withFaceLandmarks();

  if (result) return result.landmarks;
}
```

| Parameter           | Value              |
| ------------------- | ------------------ |
| Detection model     | Tiny Face Detector |
| First input size    | 512                |
| Second input size   | 320                |
| Third input size    | 608                |
| Detection threshold | 0.32               |
| Landmark count      | 68                 |
| Execution backend   | CPU                |

Detection stops when a face is successfully located.

### 3. Facial Landmark Extraction

The application extracts eye and jaw coordinates from the detected facial landmarks.

```javascript
const pair = [face.getLeftEye(), face.getRightEye()];

const jaw = face.getJawOutline();
```

The standard 68-point landmark model provides coordinates for the following facial regions.

| Region   | Landmark Indices |
| -------- | ---------------- |
| Jawline  | 0–16             |
| Eyebrows | 17–26            |
| Nose     | 27–35            |
| Eyes     | 36–47            |
| Mouth    | 48–67            |

Blink Studio primarily uses the eye and jaw landmarks for animation and facial masking.

### 4. Facial Mask Generation

The facial boundary is constructed using the detected jawline and a cubic Bézier curve that estimates the forehead region.

```javascript
mask = new Path2D();

for (const point of jaw.map(map)) {
  mask.lineTo(point.x, point.y);
}

mask.bezierCurveTo(
  ...[c1, c2, a].map(map).flatMap((point) => [point.x, point.y]),
);

mask.closePath();
```

The renderer checks whether each sample belongs to the facial region.

```javascript
ink.isPointInPath(mask, X, Y);
```

Samples outside the estimated facial boundary are excluded, allowing the portrait to appear against a black background.

### 5. Eye Alignment

The application calculates the angle between both eye centers.

```javascript
const angle = Math.atan2(b.y - a.y, b.x - a.x);
```

It also calculates the distance between the eyes.

```javascript
const gap = Math.hypot(b.x - a.x, b.y - a.y);
```

These values determine the rotation and zoom required for the eye-focused rendering mode.

---

## Mathematical Foundations

### Pixel Brightness Calculation

The application converts RGB values into a weighted brightness value.

$$
L = 0.299R + 0.587G + 0.114B
$$

The result is normalized and multiplied by the pixel's alpha value.

$$
B = \frac{L \times A}{255^2}
$$

Where:

- $R$ represents red intensity.
- $G$ represents green intensity.
- $B$ in the RGB expression represents blue intensity.
- $A$ represents alpha intensity.
- All channel values range from 0 to 255.

Implementation:

```javascript
return (
  ((0.299 * pixels[i] + 0.587 * pixels[i + 1] + 0.114 * pixels[i + 2]) *
    pixels[i + 3]) /
  65025
);
```

### Adaptive Contrast Normalization

Image brightness can vary significantly between photographs.

Blink Studio calculates brightness percentiles to adapt the rendering to each image.

```javascript
levels.sort((a, b) => a - b);

low = levels[Math.floor(levels.length * 0.07)];

high = Math.max(low + 0.12, levels[Math.floor(levels.length * 0.96)]);
```

| Parameter                | Value |
| ------------------------ | ----- |
| Lower percentile         | 7%    |
| Upper percentile         | 96%   |
| Minimum brightness range | 0.12  |

The normalized brightness is calculated as:

$$
f = \operatorname{clamp}
\left(
\frac{v-low}{high-low},0,1
\right)
$$

This helps preserve facial contrast across different lighting conditions.

### Mathematical Symbol Mapping

Each sampled region is assigned a character set according to its normalized brightness.

```javascript
const chars =
  f < 0.19 ? "−÷+" : f < 0.45 ? "×+÷=±" : f < 0.74 ? "±×÷+=√" : "∑π±×√∞";
```

| Brightness Range  | Character Set |
| ----------------- | ------------- |
| `0.00 ≤ f < 0.19` | `−÷+`         |
| `0.19 ≤ f < 0.45` | `×+÷=±`       |
| `0.45 ≤ f < 0.74` | `±×÷+=√`      |
| `0.74 ≤ f ≤ 1.00` | `∑π±×√∞`      |

The character opacity is calculated independently.

```javascript
g.globalAlpha = 0.055 + 0.945 * Math.pow(f, 0.89);
```

$$
\alpha = 0.055 + 0.945f^{0.89}
$$

This creates variations in visual intensity while keeping mathematical operators visible.

### Deterministic Symbol Selection

A coordinate-based seed determines which character is selected from each brightness group.

```javascript
const seed = Math.floor(Math.abs(Math.sin(x * 12.98 + y * 78.23) * 43758));
```

The renderer selects a character using the remainder operator.

```javascript
const character = chars[seed % chars.length];
```

This keeps symbol placement consistent between frames and prevents unnecessary random flickering.

### Spatial Sampling

The application samples the center and four neighboring positions within each symbol cell.

$$
V = \frac{4C + L + R + T + B}{8}
$$

Where:

- $C$ is the center sample.
- $L$ and $R$ are horizontal neighbors.
- $T$ and $B$ are vertical neighbors.

Giving the center sample a higher weight helps retain local image detail while smoothing small variations.

---

## Blink Animation Engine

The blinking animation is generated using mathematical interpolation and facial geometry.

Both eyelids move toward a calculated closing point while the renderer updates the affected mathematical symbols.

### Animation Timeline

| Phase    |  Start |    End | Duration |
| -------- | -----: | -----: | -------: |
| Closing  |   0 ms | 110 ms |   110 ms |
| Closed   | 110 ms | 155 ms |    45 ms |
| Opening  | 155 ms | 365 ms |   210 ms |
| Complete | 365 ms |      — |        — |

**Total blink duration: 365 milliseconds**

The opening phase takes longer than the closing phase to produce asymmetric eyelid movement.

### Smoothstep Interpolation

The animation uses a smoothstep function.

$$
S(x)=x^2(3-2x)
$$

```javascript
const clamp = (x) => Math.max(0, Math.min(1, x));

const smooth = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x));
```

### Blink Closure Function

```javascript
function closure(ms) {
  if (ms < 0 || ms >= 365) return 0;

  if (ms < 110) {
    return smooth(ms / 110);
  }

  if (ms < 155) {
    return 1;
  }

  return (1 - smooth((ms - 155) / 210)) ** 1.35;
}
```

The closure function returns a value between `0` and `1`.

|  Value | Eye State         |
| -----: | ----------------- |
| `0.00` | Fully open        |
| `0.25` | Partially closing |
| `0.50` | Half closed       |
| `0.75` | Almost closed     |
| `1.00` | Fully closed      |

### Eyelid Geometry

Each eye is represented using its detected position, orientation, width, and estimated upper and lower boundaries.

The eyelid curvature is calculated using:

$$
A(u)=\max(0,1-u^2)^{0.74}
$$

```javascript
const arch = Math.pow(Math.max(0, 1 - u * u), 0.74);
```

The upper and lower eyelids converge toward a shared seam.

```javascript
const seam = p.bottom * 0.7;

const upper = p.top + (seam - p.top) * t;

const lower = p.bottom + (seam - p.bottom) * t;
```

The animation also incorporates:

- Nearby skin brightness sampling.
- Feathered eyelid boundaries.
- Eyelash shadow approximation.
- Eyelid crease shading.
- Smooth restoration of the original portrait.

### Animation Scheduling

Blink Studio combines three browser APIs for animation scheduling.

| API                       | Purpose                        |
| ------------------------- | ------------------------------ |
| `setTimeout()`            | Schedule the next blink        |
| `requestAnimationFrame()` | Render active animation frames |
| `performance.now()`       | Measure elapsed animation time |

The live preview automatically repeats until the user pauses the animation or selects another image.

---

## Video Export

Blink Studio uses the WebCodecs API to generate video frames directly from the rendered canvas.

The export process generates individual frames with explicit timestamps, allowing animation timing to remain independent of the live preview's frame rate.

### Export Specifications

| Property                | MP4           | WebM        |
| ----------------------- | ------------- | ----------- |
| Container               | MP4           | WebM        |
| Video codec             | H.264         | VP8         |
| Codec identifier        | `avc1.420028` | `vp8`       |
| Frame rate              | 30 FPS        | 30 FPS      |
| Primary eye resolution  | 1920 × 1080   | 1920 × 1080 |
| Fallback eye resolution | 1280 × 720    | 1280 × 720  |
| Audio                   | Silent        | Silent      |
| Encoding                | Client-side   | Client-side |
| Keyframe interval       | 60 frames     | 60 frames   |
| Preview verification    | Supported     | Supported   |

### Resolution Handling

#### Eyes Mode

The eye-focused canvas is converted to a 16:9 video frame using a centered crop.

```javascript
if (strip) {
  return [shortSide === 1080 ? 1920 : 1280, shortSide];
}
```

This fills the widescreen video frame without adding unnecessary black padding.

#### Face Mode

The full-face export calculates its dimensions using the canvas aspect ratio.

The default output fits within a 1080 × 1920 boundary while preserving facial proportions.

### Export Duration

The generated video duration depends on the selected blinking interval.

```javascript
function duration() {
  return Math.max(2, Math.ceil(6000 / period())) * period();
}
```

| Blink Interval | Video Duration | Blink Cycles | Total Frames |
| -------------: | -------------: | -----------: | -----------: |
|       1 second |      6 seconds |            6 |          180 |
|      2 seconds |      6 seconds |            3 |          180 |
|      3 seconds |      6 seconds |            2 |          180 |
|      4 seconds |      8 seconds |            2 |          240 |
|      5 seconds |     10 seconds |            2 |          300 |
|      8 seconds |     16 seconds |            2 |          480 |

Every exported video contains at least two complete blinking cycles.

### MP4 Color Conversion

For MP4 generation, Blink Studio explicitly converts monochromatic canvas data into the I420 pixel format.

| Property                 | Value     |
| ------------------------ | --------- |
| Pixel format             | I420      |
| Chroma subsampling       | YUV 4:2:0 |
| Color primaries          | BT.709    |
| Transfer characteristics | BT.709    |
| Color matrix             | BT.709    |
| Color range              | Limited   |
| Chroma value             | 128       |

The luminance channel is calculated using:

$$
Y=16+\operatorname{round}\left(\frac{219R}{255}\right)
$$

```javascript
planes[i] = 16 + Math.round((219 * rgba[j]) / 255);
```

Because the generated artwork is monochromatic, the red channel represents the grayscale intensity.

This explicit conversion is intended to improve compatibility with H.264 video decoders.

### Encoding Configuration

```javascript
const config = {
  codec: mp4 ? "avc1.420028" : "vp8",
  width,
  height,
  framerate: 30,
  bitrate: width * height > 1000000 ? 10000000 : 5500000,
  hardwareAcceleration: "prefer-software",
  latencyMode: "realtime",
};
```

### Video Export Pipeline

```mermaid
flowchart TD
    A[Start Export] --> B[Calculate Dimensions]
    B --> C[Check Encoder Support]
    C --> D[Generate Animation Frames]
    D --> E[Assign Frame Timestamps]
    E --> F{Selected Format}

    F -->|MP4| G[Convert to I420]
    G --> H[H.264 Encoder]
    H --> I[MP4 Muxer]

    F -->|WebM| J[VP8 Encoder]
    J --> K[WebM Muxer]

    I --> L[Generate Video Blob]
    K --> L

    L --> M[Validate Video]
    M --> N{Validation Passed}

    N -->|Yes| O[Preview and Download]
    N -->|No| P[Try Available Fallback]
    P --> Q{Options Remaining}
    Q -->|Yes| B
    Q -->|No| R[Display Export Error]
```

### Automatic Export Fallback

When video encoding or verification fails, the application attempts the following configurations in order.

| Attempt | Format           | Resolution         |
| ------- | ---------------- | ------------------ |
| 1       | Selected format  | Primary resolution |
| 2       | Selected format  | Lower resolution   |
| 3       | Alternate format | Primary resolution |

If all attempts fail, the application displays an error message.

### Video Verification

Before making a generated video available for download, Blink Studio performs several validation checks.

- Confirms that the video can be loaded.
- Checks whether the duration is finite.
- Compares the actual duration against the expected duration.
- Samples an open-eye frame.
- Samples a closed-eye frame.
- Samples a frame near the end.
- Checks for sufficient visible pixels.
- Compares sampled frames for visible animation changes.

| Validation Parameter              | Value      |
| --------------------------------- | ---------- |
| Duration tolerance                | 150 ms     |
| Verification canvas width         | 360 px     |
| Minimum visible pixels per sample | 200        |
| Brightness threshold              | 25         |
| Minimum changed pixels            | 15         |
| Pixel difference threshold        | 12         |
| Video event timeout               | 10 seconds |

These checks help detect blank or incomplete exports. Playback compatibility can still vary between browsers, operating systems, and external media players.

---

## Performance Optimizations

### Cached Canvas Rendering

Blink Studio uses three canvas surfaces.

| Canvas   | Responsibility                           |
| -------- | ---------------------------------------- |
| `canvas` | Visible animation and final rendering    |
| `source` | Original photograph and pixel extraction |
| `layer`  | Cached mathematical portrait             |

The static portrait is generated once for the selected settings and reused during blinking.

### Partial Region Redrawing

The renderer calculates a bounding region around the animated eyes.

```javascript
ctx.drawImage(layer, l, top, r - l, b - top, l, top, r - l, b - top);
```

During a blink, only the affected eye region is restored and updated.

This reduces repeated rendering work across the rest of the portrait.

### Model Initialization Caching

```javascript
ready ??= loadModels();
await ready;
```

The model initialization promise is reused across image selections.

### Additional Optimizations

- Precomputed symbol positions.
- Cached facial geometry.
- Deterministic symbol selection.
- Cached brightness samples.
- Animation frames scheduled during active blinking.
- Cancellation of previous animation timers.
- Stale image processing protection using version identifiers.
- Explicit video frame cleanup.
- Encoder queue management.
- Temporary object URL cleanup.
- Reusable typed arrays for MP4 frame conversion.

### Memory Management

Video frames are explicitly closed after encoding.

```javascript
try {
  enc.encode(frame, {
    keyFrame: index % 60 === 0,
  });
} finally {
  frame.close();
}
```

Temporary image and video URLs are released using:

```javascript
URL.revokeObjectURL(url);
```

These measures help reduce unnecessary memory retention during repeated image processing and video generation.

---

## Privacy and Security

Blink Studio is designed around local processing.

| Operation              | Processing Location |
| ---------------------- | ------------------- |
| Image decoding         | Browser             |
| Face detection         | Browser             |
| Landmark extraction    | Browser             |
| Image transformation   | Browser             |
| Mathematical rendering | Browser             |
| Animation generation   | Browser             |
| Video encoding         | Browser             |
| Video verification     | Browser             |

### Privacy Characteristics

- No application-level image uploads.
- No remote facial inference.
- No user accounts.
- No application database.
- No backend image processing.
- No external model downloads during normal execution.
- No intentional persistent storage of uploaded photographs.

The selected photograph is processed using browser memory and temporary object URLs.

### Input Validation

The application validates image MIME types and checks file size and decoded image dimensions.

```javascript
if (!/^image\/(jpeg|png|webp|avif)$/.test(file.type)) {
  throw Error("Unsupported format");
}

if (file.size > 32 * 1024 * 1024) {
  throw Error("Photo too large");
}

if (img.naturalWidth * img.naturalHeight > 50000000) {
  throw Error("Photo too large");
}
```

These checks help reject unsupported and excessively large image inputs.

---

## Configuration and Customization

Most visual and animation behavior can be customized in `script.js`.

### Change Mathematical Symbols

Locate the `glyph()` function and modify the character groups.

```javascript
const chars =
  f < 0.19 ? "−÷+" : f < 0.45 ? "×+÷=±" : f < 0.74 ? "±×÷+=√" : "∑π±×√∞";
```

For a binary-themed portrait:

```javascript
const chars = "01";
```

For a programming-themed portrait:

```javascript
const chars = "{}[]()<>/+=*";
```

For a classic ASCII effect:

```javascript
const chars = f < 0.25 ? ".,:" : f < 0.5 ? "-=+" : f < 0.75 ? "*#%" : "@&$";
```

> Changing only the top-level `symbols` constant will not update the rendered character groups. The active character selection happens inside `glyph()`.

### Change Background Color

```javascript
const bg = "#000";
```

Example alternatives:

```javascript
const bg = "#050816";
```

```javascript
const bg = "#111827";
```

The existing MP4 encoder generates monochrome frames. Preserving custom colors in MP4 exports would also require updating `monochromeFrame()`.

### Change Blink Duration

Modify the `closure()` function and the corresponding animation completion check inside `draw()`.

```javascript
function closure(ms) {
  if (ms < 0 || ms >= 450) return 0;

  if (ms < 130) {
    return smooth(ms / 130);
  }

  if (ms < 190) {
    return 1;
  }

  return (1 - smooth((ms - 190) / 260)) ** 1.35;
}
```

For this example, update the animation loop accordingly:

```javascript
if (ms < 450) {
  frame = requestAnimationFrame(draw);
}
```

When changing blink timing, also review the closed-eye sample timestamp in `verify()`.

### Change Symbol Density

The symbol spacing values are configured through the HTML selector.

```html
<select id="size">
  <option value="15">Fine</option>
  <option value="21" selected>Medium</option>
  <option value="29">Large</option>
</select>
```

|   Value | Effect                                      |
| ------: | ------------------------------------------- |
| Smaller | More symbols and finer facial details       |
|  Larger | Fewer symbols and more prominent characters |

### Change Blink Intervals

```html
<select id="period">
  <option value="1">1 second</option>
  <option value="2">2 seconds</option>
  <option value="3" selected>3 seconds</option>
  <option value="4">4 seconds</option>
  <option value="5">5 seconds</option>
  <option value="8">8 seconds</option>
</select>
```

### Change Video Frame Rate

The default frame rate is configured inside `encode()`.

```javascript
const fps = 30;
```

When increasing the frame rate, review encoder support, bitrate, H.264 level constraints, memory consumption, keyframe spacing, and export performance.

---

## Core Functions

### Machine Learning

| Function       | Responsibility                                                  |
| -------------- | --------------------------------------------------------------- |
| `loadModels()` | Initialize TensorFlow.js and embedded neural network weights    |
| `locate()`     | Detect a face using multiple input resolutions                  |
| `eye()`        | Calculate eye position, width, orientation, and eyelid geometry |

### Image Processing

| Function       | Responsibility                             |
| -------------- | ------------------------------------------ |
| `brightness()` | Calculate normalized pixel brightness      |
| `render()`     | Generate the mathematical portrait         |
| `glyph()`      | Select and render mathematical characters  |
| `clamp()`      | Restrict numerical values to a valid range |
| `smooth()`     | Apply smoothstep interpolation             |

### Animation

| Function     | Responsibility                               |
| ------------ | -------------------------------------------- |
| `paint()`    | Render eyelid movement                       |
| `period()`   | Retrieve the selected blinking interval      |
| `stop()`     | Cancel animation timers and scheduled frames |
| `schedule()` | Schedule the next automatic blink            |
| `blink()`    | Start a blink cycle                          |
| `closure()`  | Calculate eyelid closure from elapsed time   |
| `draw()`     | Render active animation frames               |

### Video Processing

| Function            | Responsibility                            |
| ------------------- | ----------------------------------------- |
| `duration()`        | Calculate export duration                 |
| `dimensions()`      | Calculate output resolution               |
| `monochromeFrame()` | Generate I420 video frames                |
| `encode()`          | Encode and package the video              |
| `waitForVideo()`    | Wait for video loading and seeking events |
| `verify()`          | Validate generated video samples          |
| `clearDownload()`   | Release previous video resources          |
| `describe()`        | Update export information                 |

---

## Browser Compatibility

Blink Studio depends on several browser APIs.

| Browser Capability     | Required For        |
| ---------------------- | ------------------- |
| JavaScript             | Core application    |
| HTML5 Canvas           | Portrait rendering  |
| Path2D                 | Facial masking      |
| Typed Arrays           | Pixel processing    |
| requestAnimationFrame  | Blink animation     |
| Blob and Object URLs   | Local file handling |
| WebCodecs VideoEncoder | Video encoding      |
| VideoFrame             | Frame generation    |
| Fullscreen API         | Fullscreen preview  |

### Recommended Environment

- Desktop Google Chrome or Microsoft Edge.
- JavaScript enabled.
- Localhost or a secure HTTPS deployment for hosted usage.
- A device with sufficient memory for image and video processing.

Video export availability is detected at runtime.

```javascript
const codec = !!(window.VideoEncoder && window.VideoFrame);
```

The application also checks encoder configuration support before generating a video.

```javascript
await VideoEncoder.isConfigSupported(config);
```

The portrait animation can remain available on browsers that do not support the required video encoding APIs.

---

## Deployment

Blink Studio can be deployed as a static website.

### Supported Deployment Options

- GitHub Pages
- Vercel
- Netlify
- Cloudflare Pages
- Nginx
- Apache

### Deployment Configuration

| Property              | Value              |
| --------------------- | ------------------ |
| Framework             | Vanilla JavaScript |
| Build command         | None               |
| Install command       | None               |
| Output directory      | Repository root    |
| Entry point           | `index.html`       |
| Environment variables | None               |
| Backend server        | None               |

Ensure that the following files are deployed together:

```text
index.html
style.css
script.js
```

Because the application bundles model weights inside JavaScript, enabling HTTP compression and browser caching can improve subsequent page loads.

---

## Testing Checklist

The following checklist can be used for manual regression testing.

### Image Processing

- [ ] Load a JPEG portrait.
- [ ] Load a PNG portrait.
- [ ] Load a WebP portrait.
- [ ] Load an AVIF portrait.
- [ ] Reject unsupported image formats.
- [ ] Reject oversized images.
- [ ] Display a message when no face is detected.
- [ ] Process multiple image selections without refreshing.

### Facial Detection

- [ ] Detect both eyes automatically.
- [ ] Detect a slightly tilted face.
- [ ] Generate the facial boundary.
- [ ] Render the eyes without manual coordinate selection.
- [ ] Handle photographs containing multiple faces.

### Animation

- [ ] Verify continuous automatic blinking.
- [ ] Test every blinking interval.
- [ ] Trigger a manual blink.
- [ ] Pause and resume playback.
- [ ] Switch between Eyes and Face modes.
- [ ] Test Fine, Medium, and Large symbols.
- [ ] Enter and exit fullscreen.

### Video Export

- [ ] Export an MP4 video.
- [ ] Export a WebM video.
- [ ] Verify the expected output dimensions.
- [ ] Verify the expected frame count.
- [ ] Confirm visible blinking in the exported video.
- [ ] Check for blank frames.
- [ ] Test exported video playback in VLC.
- [ ] Test exported video playback in a browser.
- [ ] Verify resolution fallback.
- [ ] Verify alternate format fallback.
- [ ] Export multiple videos consecutively.

### Privacy and Offline Execution

- [ ] Run the downloaded application without an internet connection.
- [ ] Verify that face detection works offline.
- [ ] Verify that video export works offline.
- [ ] Inspect network activity during image processing.
- [ ] Confirm that selected photographs are processed locally.

---

## Troubleshooting

<details>
<summary><strong>No face detected</strong></summary>

- Use a front-facing photograph.
- Ensure both eyes are clearly visible.
- Improve the lighting conditions.
- Avoid extreme head rotation.
- Crop the image closer to the face.
- Avoid heavily obstructed facial features.

</details>

<details>
<summary><strong>The wrong face is animated</strong></summary>

Blink Studio processes one detected face per photograph.

Crop the photograph around the intended person before selecting it.

</details>

<details>
<summary><strong>The mathematical symbols are too small</strong></summary>

Select **Large** from the symbol size dropdown.

Use **Eyes** mode to increase the visible size of individual mathematical operators.

</details>

<details>
<summary><strong>The animation appears slow</strong></summary>

- Select a larger symbol size.
- Close memory-intensive browser tabs.
- Try a smaller source photograph.
- Use a desktop browser.
- Check system memory availability.

</details>

<details>
<summary><strong>The export button is missing</strong></summary>

The browser may not expose the required WebCodecs APIs.

Open the application in a supported desktop browser or start a local HTTP server.

You can inspect support through the browser console.

```javascript
console.log({
  VideoEncoder: typeof VideoEncoder,
  VideoFrame: typeof VideoFrame,
  secureContext: window.isSecureContext,
});
```

</details>

<details>
<summary><strong>The downloaded MP4 appears black</strong></summary>

- Check the generated video preview inside the application.
- Open the downloaded file in a browser.
- Try another media player.
- Test WebM export.
- Inspect the browser console for encoding errors.

Playback issues can arise from external decoder compatibility, hardware acceleration, or unsupported codec configurations.

</details>

<details>
<summary><strong>The exported video has no audio</strong></summary>

Blink Studio currently generates silent video files.

Audio tracks can be added using an external video editor.

</details>

<details>
<summary><strong>The JavaScript file is unusually large</strong></summary>

The application includes machine learning models, neural network weights, face detection libraries, and video muxers inside `script.js`.

This design enables the application to run offline without runtime dependency downloads.

</details>

---

## Known Limitations

- Only one detected face is processed per image.
- Facial landmark accuracy depends on image quality and orientation.
- Closed eyes, sunglasses, shadows, and facial obstructions can reduce detection accuracy.
- The facial boundary is estimated using landmarks and Bézier geometry.
- The blinking animation is procedurally generated from a static photograph.
- The application does not currently track real-time eye movement or gaze direction.
- CPU-based inference may take longer on lower-powered devices.
- Video encoding support depends on the browser and operating system.
- Exported videos are silent.
- The current application does not provide native 4K export.
- The embedded model bundle increases the initial JavaScript file size.

---

## Future Roadmap

### Personalized Portraits

- [ ] Custom Name Portraits using letters from a name or message.
- [ ] Romantic Mode with heart symbols and dedications.
- [ ] Couple Mode with two portraits and coordinated blinking.
- [ ] Developer Love Mode with a code-typing reveal.
- [ ] AI Caption Generator with editable suggestions.

### Camera and Interaction

- [ ] Live Camera mode with real-time facial landmark tracking.
- [ ] Left-eye and right-eye wink controls.

### Animation Improvements

- [ ] Natural randomized blinking intervals.
- [ ] Independent left and right eye blinking.
- [ ] Double-blink animation.
- [ ] Procedural pupil movement.
- [ ] Additional facial expressions.
- [ ] Adjustable eyelid speed.
- [ ] Custom animation timelines.

### Rendering Improvements

- [ ] Custom mathematical character sets.
- [ ] Matrix Rain reveal with falling characters.
- [ ] Binary portrait rendering.
- [ ] Classic ASCII portrait mode.
- [ ] Custom foreground and background colors.
- [ ] Adjustable brightness and contrast.
- [ ] Animated symbol formation.
- [ ] Particle-based portrait transitions.
- [ ] Interactive portrait positioning.

### Video Improvements

- [ ] Native 4K export.
- [ ] Configurable frame rates.
- [ ] Custom video duration.
- [ ] GIF export.
- [ ] Audio track integration.
- [ ] Music-synchronized blinking.
- [ ] Vertical 9:16 export presets and Instagram Reel templates.
- [ ] Video quality and bitrate controls.
- [ ] Export cancellation.

### Engineering Improvements

- [ ] Web Worker-based image processing.
- [ ] Optional GPU-accelerated inference.
- [ ] Modular JavaScript architecture.
- [ ] TypeScript migration.
- [ ] Automated unit testing.
- [ ] Browser-based end-to-end testing.
- [ ] Continuous integration.
- [ ] Progressive Web App support.
- [ ] Multiple face detection.

---

## Engineering Concepts Demonstrated

This project explores several software engineering and computer science concepts.

### Computer Vision

- Face detection.
- Facial landmark localization.
- Neural network inference.
- Feature extraction.
- Facial region masking.

### Mathematics

- Trigonometry.
- Euclidean distance.
- Coordinate transformation.
- Rotation matrices.
- Bézier curves.
- Smoothstep interpolation.
- Gaussian-style shading functions.
- Statistical percentile normalization.

### Computer Graphics

- Pixel manipulation.
- Canvas rendering.
- Character-based image reconstruction.
- Offscreen canvas caching.
- Partial region rendering.
- Procedural animation.
- Alpha compositing.

### JavaScript

- Asynchronous programming.
- Promises and async/await.
- Event-driven architecture.
- Typed arrays.
- Resource lifecycle management.
- Timer management.
- Browser API integration.
- State management.
- Error handling.

### Multimedia Engineering

- Video frame generation.
- Frame timestamps.
- H.264 encoding.
- VP8 encoding.
- YUV color conversion.
- Video container muxing.
- Encoder queue management.
- Video playback verification.

---

## Contributing

Contributions, bug reports, and feature suggestions are welcome.

### 1. Fork the Repository

Create a fork of this repository on GitHub.

### 2. Create a Feature Branch

```bash
git checkout -b feat/your-feature-name
```

### 3. Implement Your Changes

Please keep the following project goals in mind:

- Preserve offline functionality.
- Keep image processing local.
- Maintain existing rendering modes.
- Avoid unnecessary dependencies.
- Test animation and export behavior.
- Preserve third-party license notices.
- Update documentation when behavior changes.

### 4. Commit Your Changes

```bash
git add .
git commit -m "feat: add custom mathematical character sets"
```

### 5. Push Your Branch

```bash
git push origin feat/your-feature-name
```

### 6. Open a Pull Request

Include a description of your changes, relevant screenshots, testing details, and any known limitations.

### Suggested Commit Convention

| Prefix     | Purpose                  |
| ---------- | ------------------------ |
| `feat`     | New functionality        |
| `fix`      | Bug fixes                |
| `docs`     | Documentation updates    |
| `style`    | Formatting and styling   |
| `refactor` | Code restructuring       |
| `perf`     | Performance improvements |
| `test`     | Testing improvements     |
| `chore`    | Maintenance              |

---

## Acknowledgements

Blink Studio is built using open-source technologies and browser-native APIs.

Special thanks to the developers and contributors behind:

- [TensorFlow.js](https://github.com/tensorflow/tfjs)
- [face-api by Vladimir Mandic](https://github.com/vladmandic/face-api)
- [MP4 Muxer](https://github.com/Vanilagy/mp4-muxer)
- [WebM Muxer](https://github.com/Vanilagy/webm-muxer)

### Technical References

- [HTML Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
- [WebCodecs API](https://developer.mozilla.org/en-US/docs/Web/API/WebCodecs_API)
- [VideoEncoder](https://developer.mozilla.org/en-US/docs/Web/API/VideoEncoder)
- [VideoFrame](https://developer.mozilla.org/en-US/docs/Web/API/VideoFrame)
- [Path2D](https://developer.mozilla.org/en-US/docs/Web/API/Path2D)
- [requestAnimationFrame](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame)
- [Fullscreen API](https://developer.mozilla.org/en-US/docs/Web/API/Fullscreen_API)

---

## License

Third-party libraries included in this project remain subject to their respective licenses.

The bundled JavaScript includes license notices for the incorporated face detection and video muxing libraries.

Please preserve all applicable third-party copyright and license notices when modifying or redistributing the application.

Refer to the repository's `LICENSE` file, when provided, for licensing terms covering the original project code.

---

## Author

<div align="center">

### Subhas Mondal

Full-Stack Developer | Creative Coding | Computer Vision Enthusiast

B.Tech in Information Technology  
Jalpaiguri Government Engineering College  
Batch of 2027

[![GitHub](https://img.shields.io/badge/GitHub-Subhas6033-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Subhas6033)
[![Portfolio](https://img.shields.io/badge/Portfolio-Visit_Website-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://subhas.vercel.app/)

</div>

---

<div align="center">

### Enjoyed the project?

If you found Blink Studio interesting, consider giving this repository a ⭐.

Your support encourages further experimentation with creative coding, mathematics, and human-computer interaction.

<br />

**Built with JavaScript, Mathematics, and a Little Emotion.**

<br />

> _"I couldn't capture her soul, so I coded her eyes."_ 🖤

<br />

**© 2026 Subhas Mondal**

</div>
