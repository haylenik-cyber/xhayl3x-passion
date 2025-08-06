# Passion's Xhayl3x

A strategic AI-powered guide for couples to enhance their communication on adult platforms. The AI Co-Pilot helps craft compelling profiles, generate engaging opening messages, and optimize responses to navigate connections effectively and confidently.

## ✨ Features

This application provides a suite of tools to empower users in their communication journey within the context of ethical non-monogamy and online dating.

### Core AI Tools

*   **Outreach Generator**: Crafts compelling, tailored opening messages based on a potential connection's profile details.
*   **Response Optimizer**: Analyzes received messages and suggests responses based on the user's conversational goal.
*   **Desire Articulator**: Helps users phrase their desires, boundaries, and needs clearly and respectfully.

### Interactive & Utility Tools

*   **Truth or Dare**: An intimate game for couples with multiple "packs" of varying intensity to foster connection and exploration. Features a mutual consent mechanism for dares.
*   **Screening Questions**: Generates thoughtful questions based on categories like Safety, Desire Alignment, and Communication Style to help vet potential connections.
*   **Emergency Starter**: Provides quick, assertive, and respectful phrases for difficult social situations, such as gracefully exiting a conversation or re-establishing a boundary.

## 🎨 Design & Tech Stack

The application is designed with a sleek, modern, and dramatic "Crimson & Charcoal" theme to create a comfortable and intimate user experience.

*   **Frontend**: [React](https://react.dev/) & [TypeScript](https://www.typescriptlang.org/)
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
*   **AI Engine**: [Google Gemini API](https://ai.google.dev/) (`gemini-2.5-flash`)
*   **UI/UX**: The interface is fully responsive, accessible, and features a clean, tab-based navigation system. It includes skeleton loaders for better perceived performance and subtle animations for a polished user experience.

## 🚀 Getting Started

This project is set up to run in a specific development environment where the API key is provided as an environment variable (`process.env.API_KEY`).

### File Structure

The project is organized into logical components and services:

-   `index.html`: The main entry point of the application.
-   `index.tsx`: The React application root.
-   `App.tsx`: The main application component, handling routing between different tools.
-   `/components`: Contains all reusable React components (e.g., `Header`, `Footer`, `CoPilotUI`, `SuggestionCard`).
-   `/services`: Houses the logic for interacting with the Gemini API (`geminiService.ts`).
-   `types.ts`: Defines all TypeScript types and enums used across the application.
-   `constants.ts`: Stores constant values like prompts, tones, and game content.

## ⚠️ Disclaimer

This application is for entertainment and guidance purposes only. Users should always prioritize their safety, communicate openly, and exercise their own judgment.