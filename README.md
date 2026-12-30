# K72 Website Clone

A front-end recreation of the [K72](https://k72.ca) creative agency website, built with React to practise GSAP animations and scroll effects.

**Live demo:** [View the website](https://k72-upb4.onrender.com/)

## Features

- Staircase transition between pages
- Full-screen animated navigation menu
- Looping background video on the home page, with a video inside the headline
- Agence page with a pinned image that changes as you scroll
- Projects page with scroll-driven card animations and hover effects
- Client-side routing across Home, Agence and Projects

## Built With

- [React 19](https://react.dev)
- [Vite](https://vite.dev)
- [Tailwind CSS 4](https://tailwindcss.com)
- [GSAP](https://gsap.com) with ScrollTrigger
- [React Router](https://reactrouter.com)

## Getting Started

You need [Node.js](https://nodejs.org) 20.19+ or 22.12+.

```bash
git clone https://github.com/thakuransh22/ReactProject.git
cd ReactProject
npm install
npm run dev
```

Then open the local address shown in the terminal (usually `http://localhost:5173`).

## Project Structure

```
assets/            Team photos and icons
fonts/             Lausanne font files
public/            Background video
src/
  components/Home/ Navbar, hero text, videos, transitions, project cards
  pages/           Home, Agence, Projects
  App.jsx          Routes
  main.jsx         Entry point
```

## Disclaimer

This is a personal learning project and is not affiliated with K72. The design, logo, images and other brand material belong to their respective owners.

## Author

[thakuransh22](https://github.com/thakuransh22)
