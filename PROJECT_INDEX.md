# Project Index

## Overview

This repository is a TypeScript-based Node.js backend for `k-storage`.
It uses Express, PostgreSQL, Sequelize, JSON Web Tokens, and CORS.

## Key files

- `package.json` - project metadata, dependencies, and scripts.
- `tsconfig.json` - TypeScript compiler settings, with `src` as the root and `dist` as the output.
- `Dockerfile` / `docker-compose.yml` - containerization setup.
- `src/app.ts` - application entry point and Express server setup.

## Scripts

- `npm run dev` - starts the app with `nodemon`.
- `npm run build` - compiles TypeScript to `dist`.
- `npm start` - runs the compiled app from `dist/app.js`.

## Source structure

- `src/app.ts` - Express app initialization, PostgreSQL connection, and route mounting.
- `src/routes/users.ts` - user-related routes mounted at `/users`.
- `src/controllers/userAuth.ts` - user authentication controller logic.
- `src/controllers/tokenController.ts` - token-related controller logic.
- `src/db/sequlize.ts` - Sequelize initialization and database configuration.
- `src/db/operations/user.ts` - user database operations.
- `src/models/userModel.ts` - Sequelize user model.
- `src/models/docs.ts` - additional document model.
- `src/Config/types.ts` - configuration-related types.
- `src/types/general.ts` - shared application types.

## Runtime requirements

- PostgreSQL connection using environment variables:
  - `POSTGRES_USER`
  - `POSTGRES_HOST`
  - `POSTGRES_DATABASE`
  - `POSTGRES_PASSWORD`
  - `POSTGRES_PORT`
- The server listens on port `3000` by default.

## Notes

- The compiled output is placed in `dist`.
- `src` is the TypeScript source root.
- The app exposes a root health endpoint at `/` and user endpoints under `/users`.
