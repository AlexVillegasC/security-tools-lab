# Multi-stage build for NestJS backend
FROM node:20-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Copy package files
COPY package.json package-lock.json* ./
COPY prisma ./prisma/

# Install dependencies
RUN npm ci --only=production --ignore-scripts
RUN npx prisma generate

# Development stage
FROM base AS development
WORKDIR /app

# Install curl for healthchecks
RUN apk add --no-cache curl

# Copy package files and install all dependencies
COPY package.json package-lock.json* ./
RUN npm ci

# Copy prisma schema and generate client
COPY prisma ./prisma/
RUN npx prisma generate

# Copy source code
COPY . .

EXPOSE 3000

# Development command with auto-reload
CMD ["npm", "run", "start:dev"]

# Build stage
FROM base AS builder
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

COPY . .
COPY --from=deps /app/node_modules/.prisma /app/node_modules/.prisma
COPY --from=deps /app/node_modules/@prisma /app/node_modules/@prisma

RUN npm run build

# Production stage
FROM base AS production
RUN apk add --no-cache curl

# Create app user
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nestjs -u 1001

WORKDIR /app

# Copy package files and install production dependencies
COPY package.json package-lock.json* ./
COPY prisma ./prisma/

RUN npm ci --only=production --ignore-scripts && npm cache clean --force
RUN npx prisma generate

# Copy built application
COPY --from=builder --chown=nestjs:nodejs /app/dist ./dist
COPY --from=builder --chown=nestjs:nodejs /app/node_modules/.prisma ./node_modules/.prisma
COPY --from=builder --chown=nestjs:nodejs /app/node_modules/@prisma ./node_modules/@prisma

# Copy any additional necessary files
COPY --chown=nestjs:nodejs prisma ./prisma/

USER nestjs

EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD curl -f http://localhost:3000/health || exit 1

CMD ["node", "dist/main"]