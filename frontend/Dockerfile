# --- Stage 1: build the static Vite/React app ---
FROM node:20-alpine AS builder

WORKDIR /app

# Cached separately from source so `npm ci` only re-runs when deps change.
COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# --- Stage 2: serve the built files with nginx ---
# The build stage's node_modules never makes it into this final image,
# which is why multi-stage builds keep production images small.
FROM nginx:alpine

COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

# nginx's official image runs every executable script in /docker-entrypoint.d/
# before starting nginx itself, so this just prints the URL on startup.
COPY docker-entrypoint.d/99-print-ready.sh /docker-entrypoint.d/99-print-ready.sh
RUN chmod +x /docker-entrypoint.d/99-print-ready.sh

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
