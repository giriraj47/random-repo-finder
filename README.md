# RepoCurator

**The editorial discovery experience for modern developers.**

RepoCurator is a premium web application designed to help developers discover inspiring open-source projects. It moves beyond simple lists, offering a curated, serendipitous exploration experience with deep-dive technical insights.

## ✨ Key Features

- **Language-Based Discovery**: Browse repositories by technology stack.
- **Deep Code Exploration**: Integrated file tree and syntax-highlighted code viewer.
- **Smart Caching**: High-performance data fetching with TanStack Query and custom in-memory caching.
- **Premium UI/UX**: Modern, responsive design with smooth animations and a focus on readability.
- **Surprise Me**: Random repository selection for serendipitous discovery.

## 🛠 Tech Stack

- **Framework**: [Next.js 15+](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Full Type Safety)
- **State Management**: [TanStack Query v5](https://tanstack.com/query/latest)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **API**: [GitHub REST API](https://docs.github.com/en/rest) (via Octokit)

## 🧪 Quality Assurance

RepoCurator is built with a focus on reliability and maintainability:

- **Unit Testing**: [Vitest](https://vitest.dev/) for utility functions and core logic.
- **E2E Testing**: [Playwright](https://playwright.dev/) for critical user flows (Search -> Explore -> Navigate).
- **Type Safety**: 100% TypeScript coverage with strict mode enabled.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- GitHub Personal Access Token (for higher rate limits)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/random-github-repo.git
   cd random-github-repo
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env.local` file:
   ```env
   GITHUB_TOKEN=your_github_token_here
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

### Running Tests

- **Unit Tests**: `npm run test`
- **E2E Tests**: `npm run test:e2e`

---

Built with ❤️ for the open-source community.
