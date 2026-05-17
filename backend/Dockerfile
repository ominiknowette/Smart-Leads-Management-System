FROM node:18-alpine

WORKDIR /app

COPY package*.json ./

# Install ALL dependencies (including dev) so TypeScript is available for the build
RUN npm install

COPY . .

# Build the TypeScript project
RUN npm run build

# Remove dev dependencies after build (optional – keeps the image smaller)
RUN npm prune --production

EXPOSE 5000

CMD ["node", "dist/server.js"]