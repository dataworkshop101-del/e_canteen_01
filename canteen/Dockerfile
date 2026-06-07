# --- Stage 1: Build React Frontend ---
FROM node:18 AS frontend-builder
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ ./
RUN npm run build

# --- Stage 2: Setup Node.js Backend ---
FROM node:18
WORKDIR /app
COPY backend/package*.json ./backend/
RUN cd backend && npm install
COPY backend/ ./backend/

# Copy built React files to the backend for static serving
COPY --from=frontend-builder /app/frontend/dist ./frontend/dist

EXPOSE 5000
ENV PORT=5000
CMD ["node", "backend/server.js"]
