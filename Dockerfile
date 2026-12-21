# --- Build ---
FROM node:22-alpine AS builder
WORKDIR /app

# Use the lockfile for reproducible installs
COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

# --- Production Image ---
FROM node:22-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV HOSTNAME=0.0.0.0

RUN addgroup -S -g 1001 nodejs && adduser -S -u 1001 -G nodejs nextjs

COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
# KML is read at runtime via process.cwd()/data; copy explicitly as a safeguard
COPY --from=builder --chown=nextjs:nodejs /app/data ./data

USER nextjs

# Heroku injects PORT at runtime; server.js honors it
EXPOSE 3000
CMD ["node", "server.js"]
