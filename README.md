# Testing IT — Landing Page

A responsive, single-page marketing site for a B2B IT support company. Built with plain HTML, CSS, and vanilla JavaScript — no frameworks, build tools, or dependencies.

The page presents computer maintenance, local networks, data backups, and monthly service plans for small businesses and offices.

**Live site:** [https://sharky-it.netlify.app/](https://sharky-it.netlify.app/)

---

## Local Development

The site is hosted on Netlify. To work on it locally, open `index.html` directly in a browser, or run a local server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

> Google Fonts are loaded from the network. An internet connection is required for the correct typography.

---

## Tech Stack

| Layer      | Technology                                      |
| ---------- | ----------------------------------------------- |
| Markup     | Semantic HTML5                                  |
| Styling    | CSS3 — custom properties, Grid, Flexbox         |
| Behavior   | Vanilla JavaScript                              |
| Typography | Google Fonts — DM Serif Display + Inter         |
| Images     | Local files in `pics/`                          |

No package manager, bundler, or runtime is required.

---

## Features

- **Responsive header** with an accessible mobile menu below 900px.
- **Hero section** with a full-width split layout and illustration.
- **Services grid** that moves from 4 columns to 2 columns to 1 column.
- **Why Us section** with numbered supporting points.
- **About section** with a team image, copy, and animated statistics.
- **Call-to-action band** and a multi-column footer.
- **Scroll reveal** animations triggered by `IntersectionObserver`.
- **Stat counters** that count up once when visible.
- **Active navigation link** tracking based on the section in view.
- **Reduced-motion support** — animations are skipped when the visitor prefers less motion.
- **Graceful degradation** — content remains visible if JavaScript is unavailable or `effects.js` fails to load.

---

## Project Structure

```text
Landing Page/
├── index.html          # Page markup and content
├── style.css           # All styling, design tokens, and responsive
├── effects.js          # Scroll reveals, counters, active nav, mobile
├── README.md
└── pics/
    ├── Hero-asset.png  # Hero illustration
    ├── content1.jpg    # Alternate illustration (currently unused)
    └── content2.jpg    # About section illustration
```

---

## Design Tokens

Defined in `style.css` under `:root`:

| Token        | Value     | Usage                                      |
| ------------ | --------- | ------------------------------------------ |
| `--rose`     | `#D8A2A2` | Labels, card borders, row numbers           |
| `--pink`     | `#FFDCDC` | Service cards, Why Us background, footer    |
| `--cream`    | `#FFF9D6` | Page background, header, light buttons      |
| `--sage`     | `#8EA66B` | Primary buttons, logo mark, CTA band        |
| `--charcoal` | `#2B2524` | Text, borders, focus outlines               |

Fonts:

- **DM Serif Display** — headlines, wordmark, card titles, numbers
- **Inter** — body copy, navigation, buttons, labels

---

## Responsive Breakpoints

| Breakpoint | Main changes                                                       |
| ---------- | ------------------------------------------------------------------ |
| `≤ 1000px` | Services grid becomes 2 columns; hero stacks                      |
| `≤ 900px`  | Header collapses into a mobile menu; footer becomes 2 columns      |
| `≤ 800px`  | Why Us and About stack; reduced section spacing                    |
| `≤ 600px`  | Services and footer become 1 column; hero buttons go full-width    |
| `≤ 400px`  | Smaller wordmark, headline sizes, and menu button                  |

---

## Customization

### Colors

Edit the custom properties in `style.css`:

```css
:root {
  --rose: #D8A2A2;
  --pink: #FFDCDC;
  --cream: #FFF9D6;
  --sage: #8EA66B;
  --charcoal: #2B2524;
}
```

### Images

Replace files in `pics/` while keeping the same filenames, or update the `src` paths in `index.html`.

- Hero: `pics/Hero-asset.png`
- About: `pics/content2.jpg`

### Copy and Links

All visible text lives in `index.html`. Update the navigation anchors, contact details, email address, and footer links as needed.

### Animations

Scroll effects are opt-in via attributes:

```html
<div data-reveal data-reveal-delay="120">...</div>
```

- `data-reveal` — fade-up when the element enters the viewport.
- `data-reveal-delay` — optional stagger in milliseconds.

Motion behavior lives in `effects.js`; visual transitions live at the bottom of `style.css`.

---

## Accessibility

- Visible `:focus-visible` outlines on links and buttons.
- Mobile menu toggle exposes `aria-expanded`, `aria-controls`, and `aria-label`.
- Menu closes with `Escape` and returns focus to the toggle.
- Decorative SVG icons use `aria-hidden="true"`.
- Images include descriptive `alt` text.
- All animation respects `prefers-reduced-motion`.

---

## Placeholder Content

Before publishing, replace or verify:

- Contact email and phone number.
- Street address.
- Footer `mailto:` link (the visible text currently differs from the link target).
- “Learn more” and legal links currently point to `#`.
- The “Plans” navigation item points to `#why-us` because there is no dedicated plans section.
- `pics/content1.jpg` is available but not currently used.

---

## Deployment

Deployed as a static site on Netlify:

- **Live URL:** [https://sharky-it.netlify.app/](https://sharky-it.netlify.app/)
- **Build command:** none
- **Publish directory:** project root
- **Entry point:** `index.html`

Any push to the connected repository — or a manual drag-and-drop of the folder — deploys the site.

---

## Browser Support

Modern versions of Chrome, Edge, Firefox, and Safari. The layout uses CSS Grid, custom properties, `aspect-ratio`, and `IntersectionObserver`.
