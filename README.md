# The Teachable Robot — project website

Source of the project page for

**The Teachable Robot: Tactile process memory and structure transfer expertise via a sense of success**
Kübra Karacan, Lingyun Chen, Sami Haddadin
MIRMI and Chair of Robotics and Systems Intelligence, Technical University of Munich (TUM) · Mohamed Bin Zayed University of Artificial Intelligence (MBZUAI)

An expert guides the robot through a contact-rich process on one specimen and marks what success feels like. The robot stores that felt success as tactile process memory and runs new specimens of the process without retraining: 92% of 125 trials on 16 specimens of six processes, under a factory-level definition of success.

Planned address: https://kubrakaracan.github.io/teachable-robot/ (not online yet).

## What is here

| Path | Contents |
| :--- | :--- |
| `src/paper.mdx` | All page text: hero, results, problem, method, comparison, cost, code, dataset, citation |
| `src/components/tr/` | Page components: hero, animated process card, result charts, dot-matrix tables, video gallery, BO library |
| `src/styles/teachable.css` | Page styling |
| `src/assets/` | Figures from the paper |
| `public/videos/` | Experiment videos and their posters |
| `public/paper.pdf` | The paper |
| `public/teachable_robot_code.zip` | Code release offered for download on the page |
| `.github/workflows/astro.yml` | Builds the site and deploys it to GitHub Pages |

## Build locally

Requires Node.js 22 or later.

```bash
npm install
npm run dev      # live preview at http://localhost:4321/teachable-robot/
npm run build    # static site in dist/
```

## Put it online

1. Make the repository public (or use a GitHub plan that allows Pages for private repositories).
2. Settings → Pages → Source: **GitHub Actions**.
3. Actions → *Deploy Astro site to Pages* → **Run workflow**. To deploy on every push, uncomment the `push:` trigger in `.github/workflows/astro.yml`.

## Still to fill in

Venue and year, arXiv link, code repository link, dataset link and DOI, and the BibTeX journal and year (all in `src/paper.mdx`).

## Credits

Built on Roman Hauksson-Neill's [academic project page template](https://github.com/RomanHauksson/academic-project-astro-template) (Astro).
