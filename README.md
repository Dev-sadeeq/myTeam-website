# myTeam Multi-Page Website

A responsive, accessible multi-page website for **myTeam**, built with React, React Router, and Tailwind CSS. This project is a solution to the [Frontend Mentor myTeam multi-page website challenge](https://www.frontendmentor.io/challenges/myteam-multipage-website-mxlEauvW).

## Table of Contents

* [Overview](#overview)
  * [The Challenge](#the-challenge)
  * [Pages & Features](#pages--features)
* [Screenshots](#screenshots)
* [Links] (#Links)
* [Built With](#built-with)
* [Accessibility Highlights](#accessibility-highlights)
* [Getting Started](#getting-started)
  * [Prerequisites](#prerequisites)
  * [Installation](#installation)
* [Project Structure](#project-structure)
* [Author](#author)

## Overview

### The Challenge

Users are able to:

* View the optimal layout for each page depending on their device's screen size (mobile, tablet, and desktop).
* Navigate seamlessly across **Home**, **About**, and **Contact** pages.
* Toggle individual director cards on the **About** page to reveal personal quotes and social links.
* Fill out and submit the **Contact** form with real-time error validation and confirmation feedback.
* Navigate the entire application using only a keyboard or screen reader.

### Pages & Features

* **Home (`/`)**: Hero section, core value propositions for distributed teams, client success stories, and call-to-action banner.
* **About (`/about`)**: Company mission overview, interactive **Meet the Directors** grid with expandable quote cards, and client logo showcase.
* **Contact (`/contact`)**: Key inquiry highlights alongside a validated contact form with character-length checks, email format verification, and post-submission confirmation state.
* **Responsive Navigation**: Sticky desktop header and collapsible mobile navigation drawer with `Escape` key support.

## Screenshots

### Desktop View
![myTeam Home page on desktop](./screenshots/desktop-contact.png)

### About Page & Interactive Director Cards
![myTeam About page showing director cards on desktop](./screenshots/tablet-about.png)

### Mobile View & Navigation
![myTeam responsive layout and mobile navigation menu](./screenshots/mobile-home.png)

### Contact Form Validation & Confirmation
![myTeam Contact page form validation and submission state](./screenshots/contact-form.png)


## Links
- [Live site](https://myteam-website-beta.vercel.app/)
- [Source code](https://github.com/Dev-sadeeq/myTeam-website)

## Built With

* **React** (Hooks: `useState`, `useEffect`)
* **React Router DOM** (`Link`, client-side routing)
* **Tailwind CSS** (Mobile-first responsive layout, custom color tokens, `focus-visible` states, `motion-reduce` support)
* **Semantic HTML5 & ARIA**

## Accessibility Highlights

This project was audited page-by-page to meet WCAG accessibility best practices:

* **Semantic Landmarks & Headings**: Structured `<header>`, `<main>`, `<nav>` (with distinct `aria-label` attributes), `<section>` (linked via `aria-labelledby`), `<article>`, `<figure>` / `<blockquote>` / `<figcaption>`, `<address>`, and `<footer>` elements with a strict `<h1>`–`<h3>` hierarchy.
* **Keyboard & Focus Management**: High-contrast `focus-visible` outlines across all interactive controls, `Escape` key dismissal and `inert` / `tabIndex` focus locking on the collapsed mobile menu, and reduced-motion fallbacks (`motion-reduce:transition-none`).
* **Screen Reader Support**: Descriptive `aria-label` and `aria-expanded` states on toggle buttons, `aria-hidden="true"` on decorative SVG patterns and icons, `role="alert"` on inline form validation messages, and `role="status"` with `aria-live="polite"` on form submission confirmation.

## Getting Started

### Prerequisites

* Node.js (v18 or higher recommended)
* npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Dev-sadeeq/myteam-website.git
   ```
2. Navigate into the project directory:
   ```bash
   cd myteam-website
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## Project Structure

```text
├── public/
│   └── assets/          # SVGs, background patterns, logos, and avatars
├── screenshots/         # Desktop, mobile, and interactive state captures
├── src/
│   ├── components/
│   │   ├── DirectorCard.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   └── MobileNav.jsx
│   ├── data/
│   │   └── directors.js
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   └── Home.jsx
│   ├── App.jsx
│   └── main.jsx
└── package.json
```

## Author

* GitHub: [@Dev-sadeeq](https://github.com/Dev-sadeeq)