# Dockerfile
# syntax=docker/dockerfile:1
FROM node:20-slim AS base
WORKDIR /app

# 1️⃣ Install dependencies
COPY package.json package-lock.json ./
RUN npm ci

# 2️⃣ Copy source files
COPY . .

# 3️⃣ Generate Prisma client
RUN npx prisma generate

# 4️⃣ Build TypeScript
RUN npm run build

# 5️⃣ Run the application
CMD ["node", "dist/main"]