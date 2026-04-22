# Stage 1: Build
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .

# Create production environment file
RUN mkdir -p src/environments && \
    echo "export const environment = { \
  production: true, \
  supabaseUrl: 'https://iagenteksupabase.iagentek.com.mx', \
  supabaseAnonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.ewogICJyb2xlIjogImFub24iLAogICJpc3MiOiAic3VwYWJhc2UiLAogICJpYXQiOiAxNzE1MDUwODAwLAogICJleHAiOiAxODcyODE3MjAwCn0.23LYnOepZ9yTJObLFoTnszO5WdHpbekvgwMt8bn2o_k' \
};" > src/environments/environment.ts && \
    cp src/environments/environment.ts src/environments/environment.prod.ts

RUN npx ng build --configuration production

# Stage 2: Serve
FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/optica-principal/browser /usr/share/nginx/html
EXPOSE 80
