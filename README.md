# DevDock

**DevDock** is a premium, modern developer utility cockpit built with **Angular 22.0.0** and styled with **Tailwind CSS v4**. It packages a complete, unified suite of 10 developer tools designed for maximum speed, utility, and visual elegance.

---

## 🚀 Available Tools

1. **JSON Formatter & Viewer**: Beautify, minify, and explore JSON data using an interactive recursive tree viewer and color-coded raw syntax views.
2. **Gzip Compressor & Decompressor**: Native stream-based Gzip compression and decompression to base64 strings (with dynamic JSON output detection and tree-viewer integration).
3. **Image Compressor**: Adjust image quality (JPG/PNG/WebP) and compress live on a canvas element with direct downloads and percentage calculations.
4. **Base64 Converter**: Convert images to base64 data URIs and back with instant previews and drag-and-drop support.
5. **JWT Decoder**: Inspect JWT token headers, payloads, and signatures with distinct segment color-coding.
6. **URL Encoder/Decoder**: Easily convert URL safe paths and raw strings.
7. **Hash Generator**: Reactively calculate SHA-256 and SHA-512 values locally via the Web Crypto API.
8. **Text Utilities**: Live statistics (words, characters, spaces, lines, paragraphs) and transformation actions (UPPERCASE, lowercase, Title Case, sentence case, reverse, etc.).
9. **QR Code Generator**: Generate download-ready QR code PNGs with custom padding and sizes.
10. **Diff Checker**: Replicates a custom Longest Common Subsequence (LCS) diffing algorithm to display side-by-side or unified highlights.

---

## 🛠️ Architecture & Best Practices

DevDock is built adhering strictly to workspace **Angular Best Practices**:

- **Standalone Components**: All views and custom UI controls are standalone components (`standalone: true`).
- **Signals-Based Reactivity**: Core states, side-effects, and derived computations utilize `signal`, `computed`, `effect`, and `linkedSignal` for clean reactivity.
- **Modern Control Flow**: Uses native template control flows (`@if`, `@for (track ...)`, `@else`, `@empty`) instead of legacy structural directives.
- **Modern DI**: Utilizes the modern `inject()` API for dependency injection.
- **Tailwind CSS v4**: Theme styles are configured with Tailwind v4 variables inside `src/styles.css` for a high-end cyber-dark design.

---

## 💻 Operations

### Prerequisites

Make sure you have Node.js and npm installed.

### Development Server

Run the local dev server on port 4201:

```bash
npm run start -- --port 4201
```

Navigate to `http://localhost:4201/` in your browser.

### Building

Compile the production bundle (stored under `dist/devdock`):

```bash
npm run build
```

### Deployment

Deploy the application to Firebase Hosting:

```bash
npm run deploy
```

---

## 📂 Project Structure

```text
src/
├── app/
│   ├── app.ts                 # Root component logic & navigation routes config
│   ├── app.html               # Responsive main shell layout (sidebar menu & mobile header)
│   ├── app.routes.ts          # Lazy-loaded page routes definitions
│   └── pages/                 # Standalone tool components
│       ├── json-formatter/    # JSON Formatter & Viewer (with recursive tree components)
│       ├── gzip/              # Gzip Compressor & Decompressor
│       ├── image-compressor/  # Quality image compression
│       ├── base64/            # Base64 image encoding/decoding
│       ├── jwt/               # JWT claims decoder
│       ├── url/               # URL encoder/decoder
│       ├── hash/              # Hash string generator
│       ├── text/              # Text counts and casing utilities
│       ├── qr/                # QR Code generator
│       ├── diff/              # Diff comparisons (LCS algorithm)
│       └── not-found/         # 404 handler
├── public/                    # Static assets
└── styles.css                 # Global styles and Tailwind custom themes
```
