# MS Developer Network

The official website for the Microsoft Club Web Development Team. A highly interactive, dark-themed, premium portfolio and network hub built with React and Tailwind CSS.

**[🚀 View Live Demo](https://ms-developers-network.vercel.app/)**

## Features

- **Premium UI/UX:** Dark-mode first design with smooth, scroll-triggered animations (using a custom `useScrollReveal` hook).
- **Interactive Hero Section:** A customized particle background effect (`ParticleField`) and a dynamic typo-animation.
- **Tech Stack Marquee:** Auto-scrolling, infinite-looping display of team technologies.
- **Project Showcase:** Interactive project cards with expandable details and image previews via modals.
- **Team Directory:** Filterable team member display with roles (Design, AI/ML, DevOps, Web Dev) and dedicated profile modals.
- **Achievements Carousel:** A smooth sliding carousel highlighting major milestones and awards.
- **Timeline:** A vertical timeline showcasing upcoming and past events.
- **Responsive Design:** Fully responsive layout optimized for all screen sizes.

## Technologies Used

- **Framework:** [React](https://reactjs.org/) (bootstrapped with [Vite](https://vitejs.dev/))
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Icons:** [Phosphor Icons](https://phosphoricons.com/)
- **Animations:** CSS transitions, custom Hooks (`IntersectionObserver`), and Keyframe animations.

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/satszzz/MS-dev-network.git
   ```

2. Navigate to the project directory:
   ```bash
   cd "MS Developers Network"
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

### Running the Development Server

Start the local development server:

```bash
npm run dev
```

Open your browser and visit `http://localhost:5173/` to view the application.

## Project Structure

- `src/components/`: Reusable React components (Hero, About, Projects, Team, NavBar, Footer, Modals, etc.)
- `src/data/`: Static data files (`projects.js`, `teamMembers.js`)
- `src/hooks/`: Custom React hooks (`useScrollReveal.js`)
- `src/index.css`: Global CSS and Tailwind directives

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the [MIT License](LICENSE).
