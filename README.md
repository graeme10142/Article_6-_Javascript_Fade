# JavaScript Image Fade Effects Demo

A collection of smooth, performant image fade techniques using vanilla JavaScript and CSS. Includes progressive loading with Cloudinary LQIP (Low-Quality Image Placeholders).

## Quick Start

No build tools required! Just open `index.html` in your browser.

```bash
# Clone the repo
git clone https://github.com/graeme10142/js-fade-demo.git

# Open in browser
open index.html
```

Or use a local server for the best experience:

```bash
# Python 3
python -m http.server 8000

# Then visit http://localhost:8000
```

## What's Included

| Demo | Description |
|------|-------------|
| **Basic Fade Toggle** | Simple fade in/out with button control |
| **Fade on Load** | Images fade in automatically when loaded |
| **Scroll-Triggered Fade** | Images reveal as you scroll using Intersection Observer |
| **Hover Overlay** | Product card with info overlay on hover |
| **Click Reveal** | Toggle overlay visibility on click |
| **Crossfade Slideshow** | Auto-advancing slideshow with smooth transitions |
| **Cloudinary LQIP** | Progressive loading from blurry placeholder to sharp image |

## File Structure

```
js-fade-demo/
├── index.html      # All demos on one page
├── styles.css      # CSS transitions and layouts
├── script.js       # Vanilla JavaScript functionality
└── README.md       # You're here
```

## Using with Cloudinary

The LQIP demo uses Cloudinary's demo cloud. To use your own images:

1. [Sign up for a free Cloudinary account](https://cloudinary.com/users/register/free)
2. Replace `demo` in the URLs with your cloud name
3. Replace `sample` with your image public ID

### LQIP URL Pattern

```
# Full quality image
https://res.cloudinary.com/YOUR_CLOUD/image/upload/q_auto,f_auto/YOUR_IMAGE.jpg

# Blurred placeholder (under 2KB)
https://res.cloudinary.com/YOUR_CLOUD/image/upload/e_blur:1000,q_auto:low,w_50/YOUR_IMAGE.jpg
```

### Other Placeholder Styles

```
# Pixelated
e_pixelate:20,q_auto:low,w_50

# Dominant color (single pixel)
e_blur:2000,q_1,w_1
```

## Browser Support

- Chrome 58+
- Firefox 55+
- Safari 12.1+
- Edge 79+

Intersection Observer is used for scroll detection. For older browsers, include a [polyfill](https://github.com/w3c/IntersectionObserver/tree/main/polyfill).

## Timing Functions Reference

| Function | Best For |
|----------|----------|
| `ease-out` | Fade-ins (fast start, slow finish) |
| `ease-in` | Fade-outs (slow start, fast finish) |
| `ease-in-out` | Bidirectional toggles |
| `linear` | Mechanical/robotic effects |

### Recommended Durations

- Hover effects: 200-300ms
- Scroll reveals: 400-600ms
- Hero images: 600-1000ms

## License

MIT — use freely in your projects.

## Resources

- [LQIP Explained (Cloudinary Blog)](https://cloudinary.com/blog/low_quality_image_placeholders_lqip_explained)
- [Progressive Image Rendering](https://cloudinary.com/blog/an_introduction_to_progressive_image_rendering)
- [Intersection Observer API (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API)
