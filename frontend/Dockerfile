# Use an official Node.js runtime as a parent image
FROM node:18-alpine

# Set the working directory in the container
WORKDIR /app

# Copy package.json and package-lock.json to leverage Docker cache
COPY package*.json ./

# Install project dependencies
RUN npm install

# Copy the rest of the application code
COPY . .

# Your application runs on port 3000? The EXPOSE instruction is for documentation
EXPOSE 3000

# Command to run your app (common for dev servers)
CMD ["npm", "run", "dev"]