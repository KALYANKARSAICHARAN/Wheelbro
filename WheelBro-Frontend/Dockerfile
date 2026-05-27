# Stage 1: Build
FROM node:20-alpine AS build
WORKDIR /app

# Copy package files
COPY package.json package-lock.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Build the application
RUN npm run build

# Stage 2: Runtime
FROM nginx:alpine

# Copy custom nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy build output to nginx html directory
# Note: Angular 17+ with @angular/build:application outputs to dist/wheelbro-frontend/browser
COPY --from=build /app/dist/wheelbro-frontend/browser /usr/share/nginx/html

# Expose port 80 (will be mapped to 4200 in docker-compose)
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
