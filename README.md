# VyomGarud - UAV Systems Landing Page

This repository contains the source code for the VyomGarud landing page, a modern and responsive full-stack application for a UAV/drone systems company.

 <!-- Replace with an actual screenshot -->

## About

This project is a single-page landing page built with React and Tailwind CSS, designed to give VyomGarud a professional, military-grade, and confident online identity. The aesthetic is dark, modern, and slightly futuristic, inspired by leading tech and aerospace companies.

## Sections

1.  **Hero**: Bold introduction with company name, tagline, and a primary call-to-action.
2.  **About**: A brief summary of VyomGarud's mission and vision.
3.  **Capabilities**: A card-based layout showcasing the company's key product offerings.
4.  **Highlights**: Concise feature bullets emphasizing the system's advanced features.
5.  **Contact / Footer**: A functional contact form that submits to a backend, plus a site footer.

## Tech Stack

- **Frontend**: React (with Vite)
- **Styling**: Tailwind CSS
- **Backend**: Node.js, Express
- **Fonts**: Poppins, Inter (via Google Fonts)

## Getting Started

### Prerequisites

- Node.js (v18 or later recommended)
- npm or yarn

### Installation & Setup

1.  **Clone the repository and navigate into it:**
    ```bash
    git clone <repository-url>
    cd vite-project
    ```

2.  **Install Frontend Dependencies:**
    ```bash
    npm install
    ```

3.  **Install Backend Dependencies:**
    ```bash
    cd backend
    ```bash
    npm install
    ```

### Running the Application

You will need two separate terminals to run both the frontend and backend servers.

1.  **Start the Backend Server:**
    In the `/backend` directory, run:
    ```bash
    npm run dev
    ```
    The backend will be available at `http://localhost:3001`.

2.  **Start the Frontend Development Server:**
    In the root project directory (`/vite-project`), run:
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173`.

### Building for Production

To create a production build of the frontend, run this from the root directory:
```bash
npm run build
```
The optimized static files will be generated in the `dist/` directory. You can preview the production build locally with:
```bash
npm run preview
```