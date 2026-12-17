# Start from a small official Node.js image
FROM node:24-alpine

WORKDIR /app
ENV NODE_ENV=production

# Copy the dependency list first, so Docker can reuse this layer
# when only the code has changed
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY src ./src

# Run as a normal user, not root
USER node

# Documents the port; "docker run -p" is what actually opens it
EXPOSE 3000

CMD ["node", "src/server.js"]
