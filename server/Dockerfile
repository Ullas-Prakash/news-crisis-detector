# Use lightweight Node image
FROM node:18-alpine

# Create app directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy project files
COPY . .

# Cloud Run requires port 8080
EXPOSE 8080

# Start server
CMD ["node", "server.js"]