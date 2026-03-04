# ProBoard - Modern Project Management Dashboard

![ProBoard Screenshot](./public/proboard-screenshot.jpg) <!-- Optional: Add a screenshot here later -->

**ProBoard** is a functional, beautifully designed Project Management Dashboard built purely with React, TypeScript, and Vite. It serves as a comprehensive frontend application utilizing `localStorage` to persist comprehensive task boards, roadmaps, and analytics without the need for a backend connection.

## ✨ Features

* **Project Handling:** Create, browse, and switch between multiple separated projects seamlessly.
* **Kanban Task Board:** Fully featured drag-and-drop capability. Move tasks between "Todo", "In Progress", and "Done" columns.
* **Gantt Chart Roadmap:** Scrollable roadmap view automatically mapping your task start dates and due dates to a responsive visual timeline.
* **Analytics Dashboard:** Actionable insights built natively using inline SVGs, showing Status Distributions, Priority Breakdowns, and Project Health scores.
* **Modals & Forms:** Fully fleshed out creation flows for new projects and granular tasks.
* **Glassmorphic Design:** Modern, sleek interface tailored with custom vanilla CSS constraints for a polished "SaaS" appearance.

## 🚀 Getting Started

First, ensure you have Node.js installed, then execute the following commands to run the project locally.

1. **Install dependencies:**
    ```bash
    npm install
    ```

2. **Run the development server:**
    ```bash
    npm run dev
    ```

3. **Open the App:** Navigate to `http://localhost:5173` to view it in your browser.

## 🛠️ Technology Stack

*   **React 18**
*   **TypeScript**
*   **Vite** configuration (fast HMR)
*   **Lucide React** (icons)
*   **Vanilla CSS** (No heavy utility frameworks, raw custom UI)
*   **LocalStorage API** (for state persistence)

## 💡 How it works under the hood
The architecture revolves heavily around a central `useProjectData` hook, demonstrating competent state management and derived state metrics natively within React.

---
_Built with ❤️ for a seamless, front-end intensive project management experience._
