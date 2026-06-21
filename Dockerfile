FROM node:20

WORKDIR /app

# Copy package configuration files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy project source files
COPY . .

# Build frontend static assets into /dist
RUN npm run build

# Hugging Face Spaces require application to run on port 7860
EXPOSE 7860
ENV PORT=7860

# Run the Express server
CMD ["node", "server/index.cjs"]
