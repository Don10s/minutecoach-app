# AI-Powered Practice Platform

This is a Next.js starter project for an AI-powered practice platform. It provides a foundation for building applications that help users practice skills with real-time feedback and AI-driven insights.

## Features

- **User Authentication:** Secure sign-up, login, and password management using Firebase Authentication.
- **Practice Sessions:** An interactive interface for users to engage in practice sessions.
- **Real-time AI Feedback:** Leverages AI models to provide instant feedback to users during their practice.
- **Voice AI Interaction:** Integrated with Vapi for voice-based communication and interaction.
- **AI-Generated Content:** Uses Genkit to generate content, such as example "weak answers" for learning purposes.
- **User Dashboard:** Allows users to manage their settings and view billing information.
- **Modern UI:** Built with Next.js, Tailwind CSS, and shadcn/ui for a responsive and beautiful user experience.

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org/)
- **Backend & Authentication:** [Firebase](https://firebase.google.com/)
- **AI:** [Google AI & Genkit](https://firebase.google.com/docs/genkit)
- **Voice AI:** [Vapi](https://vapi.ai/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **UI Components:** [shadcn/ui](https://ui.shadcn.com/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Form Management:** [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/)
- **Charting:** [Recharts](https://recharts.org/)

## Getting Started

Follow these instructions to set up the project for local development.

### Prerequisites

- [Node.js](https://nodejs.org/en/) (v20 or later)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/your-repository.git
   cd your-repository
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env.local` file in the root of the project and add the necessary environment variables. You can use the `.env.example` file as a template.
   ```bash
   cp .env.example .env.local
   ```
   You will need to add your Firebase and other service credentials to this file.

4. **Run the development server:**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:8080`.

## Available Scripts

In the project directory, you can run the following commands:

- `npm run dev`
  - Runs the app in development mode with Turbopack.
  - Open [http://localhost:8080](http://localhost:8080) to view it in the browser.

- `npm run build`
  - Builds the app for production to the `.next` folder.

- `npm run start`
  - Starts the production server.

- `npm run lint`
  - Runs the Next.js linter to identify and fix code quality issues.

- `npm run typecheck`
  - Runs the TypeScript compiler to check for type errors.

- `npm run genkit:dev`
  - Starts the Genkit development server to run AI flows.

- `npm run genkit:watch`
  - Starts the Genkit development server in watch mode.
