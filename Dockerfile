FROM node:22-alpine
WORKDIR /app
COPY packages/mcp/package.json packages/mcp/package-lock.json ./
RUN npm ci --omit=dev --no-audit --no-fund
COPY packages/mcp/index.js packages/mcp/server.js ./
CMD ["node", "index.js"]






