FROM node:22-alpine

WORKDIR /app

# Copia o package.json e instala as dependências (incluindo o mysql2)
COPY package*.json ./
RUN npm install

# Copia todo o código fonte local (incluindo o server.js com MySQL)
COPY . .

EXPOSE 3000

CMD ["node", "server.js"]