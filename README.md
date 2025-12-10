# Manisha Portfolio

A modern, responsive personal portfolio website built with React, Vite, and Tailwind CSS. This project showcases my skills, experience, and creative work with smooth animations and a polished design.

## 🚀 Tech Stack

- **Framework:** [React](https://react.dev/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Utils:** clsx, tailwind-merge

## ✨ Features

- **Responsive Design:** Fully optimized for all device sizes.
- **Dynamic Sections:**
  - **Hero:** Eye-catching introduction.
  - **About:** Personal background and skills.
  - **Teaser:** Quick glimpse of work/philosophy.
  - **What's Inside:** Detailed services or skills breakdown.
  - **Portfolio Stream:** Showcase of projects.
  - **Contact:** Interactive contact section.
- **Smooth Animations:** Powered by Framer Motion for an engaging user experience.

## 🛠️ Getting Started

### Prerequisites

- Node.js (v16 or higher recommended)
- npm or yarn

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd web
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

    The app will be available at `http://localhost:5173`.

### Building for Production

To create a production-ready build:

```bash
npm run build
```

## 📂 Project Structure

```text
src/
├── components/   # Reusable UI components (Navbar, etc.)
├── sections/     # Main page sections (Hero, About, Portfolio, etc.)
├── data/         # Static data files
├── assets/       # Images and other static assets
└── App.jsx       # Main application component
```