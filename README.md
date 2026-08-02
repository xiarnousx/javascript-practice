# JavaScript Practice

A collection of standalone projects for practicing JavaScript/TypeScript frameworks, libraries, and architectural patterns. Each top-level folder is an independent project with its own dependencies.

## Projects

- **joy-of-javascript-book/** — Core JavaScript exercises (chapters ch2-ch9) using Babel, exploring functional programming with Lodash/Ramda and stage-proposal syntax (pipeline operator, throw expressions, etc.).
- **practice-react/** — React + Redux Toolkit + React Router playground built with Vite, including virtualization via `react-window`.
- **project-1/** — Full-stack app with an Express/MongoDB API (`api/`) and a React + TanStack Query + Redux Toolkit web client (`web/`), orchestrated via Docker Compose and Nginx.
- **react-in-depth/** — A series of focused React sub-projects covering state management (Redux Toolkit, Zustand, XState, Context), data fetching (TanStack Query, MSW), TypeScript, patterns, and Vitest testing.
- **redux-legacy/** — Next.js movie store app using classic Redux (`redux` + `react-redux`) for state management.
- **redux-movie-store/** — Early/abandoned scaffold for the movie store app (build cache only, superseded by `redux-legacy` and `redux-rtk`).
- **redux-rtk/** — Next.js movie store app using Redux Toolkit, the RTK counterpart to `redux-legacy`.
- **redux-rtk-essentials/** — Create React App project for practicing Redux Toolkit fundamentals with React Testing Library.
- **social-app-redux/** — Social media app built with Redux for state management, demonstrating Redux patterns and best practices.
- **simple-express/** — Minimal Express REST API using lowdb for storage, with Docker support.
- **ts-advanced-concepts/** — TypeScript exercises covering advanced type-system features (records, tuples, conditional types, classes).
- **valpay-challenge/** — Serverless (AWS Lambda + API Gateway + DynamoDB) technical interview solution, deployed via AWS SAM.
- **wm-test/** — Microservices technical test: a GraphQL gateway, and locations/contacts/geodistancer services communicating over Redis, for finding nearby business partners.

## Structure

```
javascript-practice/
├── joy-of-javascript-book/                        # Core JS exercises (Babel, functional programming)
│   ├── ch2 .. ch9/
│   ├── domain/
│   ├── lib/
│   ├── validators/
│   └── value/
├── practice-react/             # React + Redux Toolkit + Router (Vite)
│   ├── public/
│   └── src/
├── project-1/                  # Full-stack app (Docker Compose)
│   ├── api/                    # Express + MongoDB API
│   ├── web/                    # React + TanStack Query + Redux Toolkit
│   └── nginx/
├── react-in-depth/             # React sub-project series
│   ├── react-in-depth-api-1/
│   ├── react-in-depth-api-2/
│   ├── react-in-depth-api-3/
│   ├── react-in-depth-patterns/
│   ├── react-in-depth-state/
│   ├── react-in-depth-ts/
│   └── react-in-depth-vitest/
├── redux-legacy/                # Next.js movie store (classic Redux)
│   ├── public/
│   └── src/
├── redux-movie-store/           # Superseded scaffold (build cache only)
├── redux-rtk/                   # Next.js movie store (Redux Toolkit)
│   ├── public/
│   └── src/
├── redux-rtk-essentials/        # CRA + Redux Toolkit fundamentals
│   ├── public/
│   └── src/
├── social-app-redux/             # Social media app (Redux state management)
├── simple-express/               # Minimal Express + lowdb API
│   ├── db/
│   ├── handlers/
│   ├── models/
│   └── routers/
├── ts-advanced-concepts/         # TypeScript advanced type-system exercises
│   └── src/
│       ├── 1-basics/
│       ├── 2-classes/
│       ├── 3-records/
│       ├── 4-arrays-tuples/
│       └── 5-conditional-types/
├── valpay-challenge/             # Serverless (Lambda/API Gateway/DynamoDB) via SAM
│   ├── functions/
│   └── tests/
└── wm-test/                       # GraphQL microservices test (Redis events)
    ├── gateway/                  # GraphQL gateway
    ├── contacts/                 # Partner management service
    ├── geodistancer/             # Distance calculation service
    ├── locations/                # Locations service
    └── ui/                        # React + Apollo client UI

```
