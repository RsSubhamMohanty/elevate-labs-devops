# Use Node.js 22 Alpine as the base image
FROM node:22-alpine

# Set working directory inside container
WORKDIR /app

# Copy package files first
COPY package*.json ./

# Install production dependencies
RUN npm ci --omit=dev

# Copy application source code
COPY src/ ./src/

# Set production environment
ENV NODE_ENV=production

# Expose application port
EXPOSE 3000

# Start the Node.js application
CMD ["node", "src/server.js"]