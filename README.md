# EX LAB

An interactive learning platform that brings microbiology, zoology and
medicine to life through virtual lab simulations.

EX LAB is a static website: plain HTML and CSS, no build step and no
server-side code.

## Project structure

```
EX-lab/
├── index.html                  # Home page
├── index2.css                  # Main stylesheet (design system, colors, nav)
├── README.md                   # This file
├── imgs/                       # Images and favicon
├── login_signup_page/          # Login and sign-up pages
├── endcyclopedia/
│   └── en.html                 # Encyclopedia page (English)
├── courses/
│   ├── index.html              # Courses page (coming-soon course cards)
│   └── courses.css             # Courses page styles
├── simulation/
│   └── index.html              # Simulation page (placeholder)
├── community/
│   └── index.html              # Community page (placeholder)
└── placeholder.css             # Shared styles for the placeholder pages
```

## How to run

It is a static site, so no installation is needed:

1. Clone or download this repository.
2. Open `index.html` in any modern browser.

Or serve it locally (optional, nicer for relative paths):

```bash
# Python 3
python -m http.server 8000
# then open http://localhost:8000
```

You can also host it for free with GitHub Pages: Settings > Pages > deploy
from the main branch, then visit the published URL.

## Pages

- **Home** - landing page with the main sections: courses, simulation,
  encyclopedia, community.
- **Courses** - coming-soon cards for the first four courses.
- **Simulation** - placeholder for the virtual labs.
- **Encyclopedia** - science encyclopedia page.
- **Community** - placeholder for the community space.
