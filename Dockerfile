# ==========================================
# Stage 1 - Build Angular Application
# ==========================================
FROM node:14-alpine AS builder

WORKDIR /app

# Copy package files first (Docker cache optimization)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy application source
COPY . .

# Build Angular app
RUN npm run build -- --configuration production


# ==========================================
# Stage 2 - Nginx
# ==========================================
FROM nginx:1.27-alpine

# Remove default nginx files
RUN rm -rf /usr/share/nginx/html/*

# Copy custom nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy Angular build output
COPY --from=builder /app/dist/ai-hmis-frontend/ /usr/share/nginx/html/

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]