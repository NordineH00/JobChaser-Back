## Description

JobChaser API – A REST API built with NestJS in TypeScript using Prisma ORM.
This API serves JobChaser, a CRM designed to help users manage and track their job search efficiently.


## Installation

```bash
$ npm install
```

## .env specification

Create a .env file at the root of the project. You can use the provided .env.example as a reference:

```bash
# Database configuration (Prisma)
# Format : mysql://USER:PASSWORD@HOST:PORT/DATABASE
DATABASE_URL="mysql://USER:PASSWORD@HOST:PORT/DATABASE"

# FRONT
FRONT_URL='http://localhost:5173'

# JWT secrets for authentication
JWT_SECRET="your_access_token_secret_phrase"
REFRESH_SECRET_KEY="your_refresh_token_secret_phrase"

# NATS
NATS_URL=nats://localhost:4222



```
## Prisma Setup

```bash
# Apply database migrations
$ npx prisma migrate dev

# Seed database
$ npm run seed

```
## Running the app

```bash
# Development mode
$ npm run start

# Watch mode (auto-reload)
$ npm run start:dev


```
