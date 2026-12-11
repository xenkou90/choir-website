# Ambitus Choir Website

A website for Ambitus Choir, a mixed choral ensemble from Nea Smyrni, Athens, founded in 2002. I built it as a gift, designing and coding every part of it from scratch.

**Live site:** _add the link here after deploying_

## Features

- Responsive layout with a mobile hamburger menu
- Sticky navbar with a glass blur effect and active-section highlighting
- Photo gallery with a click-to-open lightbox
- Upcoming performances list driven by a JSON file, so events can be updated without touching any component code
- Contact form with client-side validation (UI only, no email sending yet)
- Smooth scrolling, scroll-triggered fade-ins, and support for reduced-motion preferences

## Tech Stack

- React + TypeScript
- Vite
- Tailwind CSS v4
- Cormorant Garamond (Google Fonts)

## Getting Started

```bash
git clone https://github.com/xenkou90/choir-website.git
cd choir-website
npm install --legacy-peer-deps
npm run dev
```

`--legacy-peer-deps` is needed because Tailwind's Vite plugin hasn't yet declared support for Vite 8.

## Project Structure

```
src/
├── components/    Navbar, Hero, About, Gallery, Calendar, Contact, Footer, Reveal
├── assets/        Photos
├── events.json    Upcoming performances
├── App.tsx
└── index.css
```

## Updating the Events

Edit `src/events.json`. Each event has a `date`, `title`, `venue`, `city` and `description`.

## What I Learned

- Structuring a React app into small, reusable components
- Using the browser's IntersectionObserver API for active nav links and scroll animations
- Responsive design with Tailwind's breakpoint prefixes
- Keeping content (JSON) separate from presentation (components)
- Debugging build tooling and cross-browser quirks (Firefox renders scrollbar styling differently)

## Roadmap

- Connect the contact form to a real email service
- Replace the placeholder social links with the choir's real profiles
- Add a bilingual (Greek/English) toggle

## License

MIT
