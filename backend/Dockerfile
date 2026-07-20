# Base image: Alpine keeps the image small, but Puppeteer's own bundled
# Chromium download doesn't work well on Alpine's musl libc, so we install
# Chromium from Alpine's own package repo instead and point Puppeteer at it.
FROM node:20-alpine

# Chromium + the shared libraries it needs to actually render pages headlessly.
RUN apk add --no-cache \
    chromium \
    nss \
    freetype \
    freetype-dev \
    harfbuzz \
    ca-certificates \
    ttf-freefont

# Tell Puppeteer: don't download your own Chromium, use this system one instead.
ENV PUPPETEER_SKIP_DOWNLOAD=true \
    PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium-browser

WORKDIR /app

# Copy only the manifest first so this layer is cached and `npm ci` only
# re-runs when dependencies actually change, not on every source edit.
COPY package*.json ./
RUN npm ci --omit=dev

COPY . .

# Run as a non-root user instead of Docker's default root.
RUN addgroup -S appgroup && adduser -S appuser -G appgroup
USER appuser

EXPOSE 3000

CMD ["node", "server.js"]
