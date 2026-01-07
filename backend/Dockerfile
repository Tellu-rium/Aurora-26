# Simple Backend Dockerfile
# This builds and runs the Node.js backend server

# Use Node.js version 20 (lightweight Alpine version)
FROM node:20-alpine

# Set working directory inside container
WORKDIR /app

# Copy package files first (for better caching)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy all backend code
COPY . .

# Expose port 5000 for the API
EXPOSE 5000

# Start the server
CMD ["npm", "run", "dev"]
