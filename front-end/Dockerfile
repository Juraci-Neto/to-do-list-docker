# --- ETAPA 1: Build da aplicação React ---
FROM node:22-alpine AS builder

WORKDIR /app

# Copia os ficheiros de dependências e instala
COPY package*.json ./
RUN npm install

# Copia o código fonte local do front-end e faz a compilação
COPY . .
RUN npm run build

# --- ETAPA 2: Servir com Nginx ---
FROM nginx:alpine

# Copia os ficheiros compilados para a pasta padrão do Nginx
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]