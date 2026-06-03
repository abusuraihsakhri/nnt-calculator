# nnt-calculator

A visual **Number Needed to Treat (NNT)** calculator for clinicians, researchers, and medical students. Enter control and treatment event rates — get NNT, ARR, RRR, RR, a plain-English interpretation, and a frequency icon array.

![NNT Calculator screenshot](./public/screenshot.png)

## Features

- **Four core EBM metrics**: NNT, ARR, RRR, RR — with formulas shown
- **Plain-English interpretation** auto-generated from inputs
- **Frequency icon array**: toggle between 100-person and 1,000-dot visualisations
- Input validation with clear error messages
- Zero backend — runs entirely in the browser
- Deployable to Vercel / Netlify in one click

## Metrics

| Metric | Formula | Meaning |
|--------|---------|---------|
| **NNT** | ⌈1 / ARR⌉ | Patients to treat to prevent 1 event |
| **ARR** | CER − EER | Absolute risk difference |
| **RRR** | ARR / CER | Proportion of baseline risk removed |
| **RR** | EER / CER | Event rate ratio, treatment vs control |

*CER = Control Event Rate · EER = Experimental (Treatment) Event Rate*

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Open `http://localhost:5173` in your browser.

## Project Structure

```
nnt-calculator/
├── src/
│   ├── App.jsx              # Main application component
│   ├── nntMath.js           # Pure calculation functions (no React dependency)
│   ├── index.css            # Tailwind base styles
│   ├── main.jsx             # React entry point
│   └── components/
│       ├── MetricCard.jsx   # Single metric display card
│       └── IconArray.jsx    # Frequency icon array visualisation
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

## Deploy

**Vercel** (recommended):
```bash
npm i -g vercel && vercel
```

**Netlify**: drag the `dist/` folder (after `npm run build`) into the Netlify dashboard.

## Color Coding (Icon Array)

| Color | Meaning |
|-------|---------|
| 🔵 Blue | Event in the control group — **prevented** by treatment |
| 🟠 Orange | Event that occurred **despite** treatment |
| ⚫ Gray | No event |

## License

MIT
