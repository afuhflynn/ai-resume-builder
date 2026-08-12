# Build stage
FROM node:22-alpine AS builder

WORKDIR /app

# Install dependencies for Puppeteer / Sharp
RUN apk add --no-cache \
    chromium \
    nss \
    freetype \
    harfbuzz \
    ca-certificates \
    ttf-freefont \
    udev \
    ttf-liberation

ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=false
ENV PUPPETEER_CACHE_DIR=/app/node_modules/.cache/puppeteer
ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium-browser

# Copy package files
COPY package.json pnpm-lock.yaml puppeteer.config.cjs ./
COPY .npmrc* ./

# Install pnpm
RUN npm install -g pnpm

# Install dependencies
RUN pnpm install --frozen-lockfile

# Install Chrome for Puppeteer
RUN pnpm exec puppeteer browsers install chrome --install-deps || \
    npx puppeteer browsers install chrome || \
    echo "Puppeteer chrome install skipped"

# Copy prisma schema
COPY prisma ./prisma

# Generate Prisma client
RUN pnpm prisma generate

# Copy source code
COPY . .

# Build application
RUN pnpm build

# Production stage
FROM node:22-alpine AS runner

WORKDIR /app

# Install chromium deps for Puppeteer high-res thumbnails
RUN apk add --no-cache \
    chromium \
    nss \
    freetype \
    harfbuzz \
    ca-certificates \
    ttf-freefont \
    udev \
    ttf-liberation

ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=false
ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium-browser
ENV PUPPETEER_CACHE_DIR=/app/node_modules/.cache/puppeteer

# Install pnpm
RUN npm install -g pnpm

# Copy package files
COPY package.json pnpm-lock.yaml puppeteer.config.cjs ./
COPY .npmrc* ./

# Install production dependencies only
RUN pnpm install --frozen-lockfile --prod

# Ensure puppeteer cache is available in prod (copy from builder if exists)
COPY --from=builder /app/node_modules/.cache/puppeteer ./node_modules/.cache/puppeteer

# Copy built application from builder
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma

# Set environment to production - keep high-res enabled by default in prod
ENV NODE_ENV=production
ENV ENABLE_PUPPETEER=true

# Expose port
EXPOSE 3000

# Start application
CMD ["pnpm", "start"]
