# Ashwin — Developer Portfolio

Personal developer portfolio built step by step using **HTML5**, **CSS3**, and **Vanilla JavaScript** to document my learning journey, technical foundations, and upcoming projects.

- **Live Website:** [https://ashwin-dev12.github.io/ashwin-portfolio/](https://ashwin-dev12.github.io/ashwin-portfolio/)
- **Repository:** [https://github.com/Ashwin-Dev12/ashwin-portfolio](https://github.com/Ashwin-Dev12/ashwin-portfolio)

---

## Project Status

This portfolio is **live, functional, and under active development**. The core layout, responsive navigation, accessibility features, and contact links are complete; completed projects in **Project Lab** and a downloadable PDF **Resume** will be added as they become ready.

---

## Overview

I am a BCA student from India building my foundation in software development. This portfolio was created with a focus on understanding how core web technologies work rather than using frameworks or templates. It was developed with AI-assisted guidance while manually reviewing, testing, and practicing HTML, CSS, and JavaScript concepts along the way.

---

## Technologies Used

- **HTML5** — Semantic page structure (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`) and accessible attributes
- **CSS3** — Custom properties (`:root` variables), Flexbox, CSS Grid, fluid `clamp()` typography, and responsive media queries
- **Vanilla JavaScript** — Lightweight DOM manipulation for the mobile navigation menu
- **Google Fonts** — `Plus Jakarta Sans` and `JetBrains Mono`
- **GitHub Pages** — Static site hosting

---

## Implemented Features

- **Responsive Sticky Header & Mobile Menu:** Collapses into a hamburger menu on screens `<= 768px`, closes on link click, `Escape` key press, or window resize past `768px`, and updates `aria-expanded`.
- **Smooth Anchor Navigation:** Section links and Hero CTAs scroll smoothly with `scroll-margin-top` so headings are not hidden behind the sticky header.
- **Accessibility Support:** Includes a keyboard-accessible Skip to Content link, `:focus-visible` outlines, descriptive `aria-label` attributes, and `@media (prefers-reduced-motion: reduce)`.
- **Honest Portfolio Sections:**
  - **Hero:** Personal introduction, CTAs, and static *Learn / Build / Improve* philosophy cards.
  - **About Me:** Educational background, current learning focus, and career goals.
  - **Technical Skills:** Categorized skills with honest proficiency badges (*Basic*, *Beginner*, *Currently Learning*) instead of percentage bars.
  - **Project Lab:** Honest *Coming Soon* empty state with a commented-out HTML template ready for future projects and video walkthrough links.
  - **Learning Journey & Practical Experience:** Current study priorities and ~2 months of informal local AI tools/automation exploration.
  - **Resume & Contact:** *Resume — Coming Soon* placeholder plus working Email, GitHub, and LinkedIn links.

---

## Project Structure

```text
ashwin-portfolio/
├── index.html   # Semantic page structure and portfolio content
├── style.css    # Design tokens, layout, responsive breakpoints, and accessibility styles
├── script.js    # Mobile navigation toggle, Escape key, and resize handling
└── README.md    # Project documentation
```

---

## Running Locally

Because this is a static site with no build step or dependencies, you can run it directly:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Ashwin-Dev12/ashwin-portfolio.git
   ```
2. **Open the folder:**
   ```bash
   cd ashwin-portfolio
   ```
3. **Open `index.html`** in any modern web browser (double-click the file or use a local server such as VS Code Live Server).

---

## Learning Objectives

- Understand semantic HTML5, heading hierarchy, and basic web accessibility.
- Practice CSS layout systems (Flexbox and CSS Grid) and responsive design across mobile, tablet, and desktop viewports.
- Learn DOM selection, event listeners, and state toggling in Vanilla JavaScript.
- Practice Git and GitHub workflows while maintaining a clean, readable codebase.
- Understand, debug, and modify AI-assisted code rather than treating it as a black box.

---

## Future Improvements

- Add my first completed projects (with source code, live demos, and walkthrough videos) to **Project Lab**.
- Attach a downloadable PDF resume inside an `assets/` folder once ready.
- Refactor repeated HTML sections into a data-driven JavaScript structure after practicing arrays and DOM rendering.

---

## Author

**Ashwin** — BCA Student & Aspiring Software Developer (India)

- **GitHub:** [github.com/Ashwin-Dev12](https://github.com/Ashwin-Dev12)
- **LinkedIn:** [linkedin.com/in/ashwin-prajapati-a700a7264](https://www.linkedin.com/in/ashwin-prajapati-a700a7264/)
- **Email:** [ashwin9320154802@gmail.com](mailto:ashwin9320154802@gmail.com)
