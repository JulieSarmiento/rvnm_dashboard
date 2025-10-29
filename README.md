# REVENIUM TEST

## PROJECT STRUCTURE

Is a monolith project with backend and frontend concerns separated.

- For a moment I thought in using barrel patterns to separate frontend concerns like all a single component is related to have it in a single folder, just to make it look very structured even thought is not that big the exercise, but I decided not to, since imports can get complicated if not done properly, and in real life could cause more problems (circular dependencies, etc) than it solves, also it increases the time setting up linters.

- In that same line, I thought about using a domain folder (like in a DDD structure) with a barrel export for types and chart data, but since I'm not using barrels I turned to a simple and regular folder structure where still files are grouped by functionality.

- I decided to use TanStack to create polling logic, since it already has features to help with polling and can help with debugging, even though I had to add come features extra to complete the exercise (like the since functionality)

- Shadcn helped me avoid creating some styling and save some time.

Overall, my decisions are based in simpleness and ease to use and tweak.

## TECH STACK DECISIONS

### Frontend

- Vite: for fast dev and building, like how it helps to clean code for prod
- ESLint: for code quality while it is easy to configure and add/remove rules
- Tailwind: Granular versatily
- Zustand: Very Lightweight, easy to create stores and is not overcomplicated
- TanStack Query: allowssome flexibility and features to help with debugging
- Shadcn: Simple and modern UI components, avoiding to think too much in styling and works perfect with Tailwind
- Lucide: Helpful icon library, some visuals are good
- Recharts: Simple and modern charting library, quick learning curve
- Vitest: Simple and modern testing library, taking advantage of Vite

### Backend

- Node.js + Express: personal choice

### Installation
using pnpm as package manager:

```bash
git clone https://github.com/your-username/revenium.git

pnpm install

pnpm run dev

```

## Docker

- Dockerfile.client: for building the frontend
- Dockerfile.server: for building the backend
- docker-compose.yml: for running the frontend and backend

## Running the project

```bash
docker compose up --build
#if it needs to be build individually
docker compose up --build client / docker compose up --build server

# for a lighter build
docker compose build --no-cache client / docker compose build --no-cache server 

```

- Open the app:
- http://localhost:8080
- http://localhost:5000/api/health to hit the server only
