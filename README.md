<div align="center">

<h1>The Teachable Robot</h1>

<h3>Tactile process memory and structure transfer expertise via a sense of success</h3>

Kübra Karacan<sup>1,2,3</sup> &nbsp;·&nbsp;
Lingyun Chen<sup>1,2,3</sup> &nbsp;·&nbsp;
Sami Haddadin<sup>3,*</sup>

<sup>1</sup>MIRMI, Technical University of Munich (TUM) &nbsp;&nbsp;&nbsp;
<sup>2</sup>Chair of Robotics and Systems Intelligence, TUM &nbsp;&nbsp;&nbsp;
<sup>3</sup>Mohamed Bin Zayed University of Artificial Intelligence (MBZUAI)

<br>

<a href="https://kubrakaracan.github.io/teachable-robot/"><img src="docs/assets/buttons/project.svg" alt="Project page" height="40"></a>
<a href="https://kubrakaracan.github.io/teachable-robot/paper.pdf"><img src="docs/assets/buttons/paper.svg" alt="Paper (PDF)" height="40"></a>
<a href="https://kubrakaracan.github.io/teachable-robot/#videos"><img src="docs/assets/buttons/videos.svg" alt="Videos" height="40"></a>
<a href="https://kubrakaracan.github.io/teachable-robot/#code"><img src="docs/assets/buttons/code.svg" alt="Code" height="40"></a>
<a href="https://kubrakaracan.github.io/teachable-robot/#dataset"><img src="docs/assets/buttons/dataset.svg" alt="Dataset" height="40"></a>

</div>

<p align="center"><img src="src/assets/hero-figure.jpg" alt="Teachable robot, human expert, expert robot: through kinesthetic teaching the expert guides the robot through a task, and tactile process memory and structure give the robot a sense of success" width="100%"></p>

**How can a robot acquire the expertise of a human craftsman?** Industrial societies risk losing the physical expertise of their skilled workers as they retire. With the **Teachable Robot**, an expert guides the robot through a contact-rich process on one specimen and marks what success feels like. The robot keeps this felt success as **tactile process memory**: the tactile event that ends each basic operation. A deterministic execution layer then runs new specimens of the process **without retraining**. Under a factory-level definition of success (robot-ended, within tolerance, no intervention, retry or reset), one model per process succeeded in **92% of 125 trials on 16 specimens of six processes**, taught from **7.4 min** of robot recordings per basic operation. Three fine-tuned frontier vision-language-action models, scored against the same criterion, seated **no plug in 60 trials**.

---

## 🧩 Processes

Six contact-rich processes, 16 specimens, one model per process.

<p align="center"><img src="docs/assets/process-wall.jpg" alt="Expert teaching, plugging, screwing, unscrewing, wiping and needle injection" width="100%"></p>

| Process | Specimens | Success (level V) |
| :--- | :--- | ---: |
| Injection | muscle, vein | 20/20 |
| Wiping | planar, curved, inclined, disturbed surface | 5/5 |
| Screwing | hex 6.12, hex 6.20, wood TX10.12 | 29/30 |
| Insertion | short peg, thin peg | 19/20 |
| Plugging | USB, Ethernet | 18/20 |
| Unscrewing | hex 6.12, hex 6.20, wood TX10.12 | 24/30 |
| **All** | **16 specimens** | **115/125 (92%)** |

## 🧠 How it works

<p align="center"><img src="src/assets/teaching.png" alt="What a person teaches the robot once: the expert guides the robot, the demonstration divides into basic operations, and tactile process memory turns the measured interaction into the authority weights of each basic operation" width="80%"></p>

- **Teach once.** The expert guides the robot through the process on one teaching specimen. The demonstration fixes the process graph: which basic operations (BOs) run and in which order.
- **Mark what success feels like.** In a few recordings per BO, the expert marks the physical event that ends it. The robot learns one completion detector per event.
- **Execute as a continuous flow.** At run time, the tactile process memory turns the measured interaction into completion evidence, and authority passes smoothly from one BO to the next through one force–impedance controller.
- **Reuse on new specimens.** Nothing is retrained when the connector, screw, peg or tissue changes: the recorded interaction histories group by process (54% of variance) rather than by specimen (4%).

## 🌐 This repository

This repository holds the source of the [project page](https://kubrakaracan.github.io/teachable-robot/), built with [Astro](https://astro.build).

```bash
git clone https://github.com/kubrakaracan/teachable-robot.git && cd teachable-robot
npm install
npm run dev      # live preview at http://localhost:4321/teachable-robot/
```

| Path | Contents |
| :--- | :--- |
| `src/paper.mdx` | All page text |
| `src/components/tr/` | Page components: hero, result charts, dot-matrix tables, video gallery, BO library |
| `src/assets/`, `public/videos/` | Figures and experiment videos |
| `public/paper.pdf` | The paper |
| `public/teachable_robot_code.zip` | The code release offered on the page |

Every push to `main` rebuilds the site and deploys it to GitHub Pages.

## 🙏 Acknowledgements

This work was funded by the Deutsche Forschungsgemeinschaft through the Gottfried Wilhelm Leibniz Programme (award to S. Haddadin; grant no. HA7372/3-1). The page is built on Roman Hauksson-Neill's [academic project page template](https://github.com/RomanHauksson/academic-project-astro-template).

## 📝 Citation

```bibtex
@article{karacan_teachable_robot,
  title   = {The Teachable Robot: Tactile process memory and structure transfer expertise via a sense of success},
  author  = {Karacan, K{\"u}bra and Chen, Lingyun and Haddadin, Sami},
  url     = {https://kubrakaracan.github.io/teachable-robot/},
  year    = {2026}
}
```
