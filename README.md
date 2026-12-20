# To-Do List Full-Stack com Docker e Load Balancer

Aplicação **To-Do List** conteinerizada utilizando **Docker Compose**, com front-end em **React**, API **Node.js (Express)** escalada em **4 instâncias**, balanceamento de carga com **Nginx** e banco de dados **MySQL 8.0**.

## Arquitetura

Todos os serviços se comunicam dentro da rede interna `cloud-network`:

- **Front-end (`to-do-list-react`)**: Aplicação React (Vite) servida via Nginx na porta **`8080`**.
- **Load Balancer (`nginx-load-balancer`)**: Nginx atuando como proxy reverso e balanceador de carga na porta **`3000`**, distribuindo as requisições entre as 4 instâncias da API.
- **Back-end (`todo-api-app1` a `todo-api-app4`)**: 4 réplicas da API REST em Node.js + Express conectadas ao banco de dados via driver `mysql2`.
- **Banco de Dados (`mysql-todo-db`)**: MySQL 8.0 com `healthcheck` configurado (para evitar erros de inicialização antes do banco estar pronto), volume persistente (`db_data`) e porta exposta **`3307`** (mapeada para `3306` interna).

## Tecnologias Utilizadas

- **Front-end:** React, Vite, Nginx
- **Back-end:** Node.js, Express, MySQL2
- **Banco de Dados:** MySQL 8.0
- **Infraestrutura:** Docker, Docker Compose, Nginx (Load Balancer)

## Como Executar o Projeto

### Pré-requisitos
- [Docker](https://www.docker.com/) e Docker Compose instalados.

### Passo a passo

1. Clone o repositório:
   ```bash
   git clone [https://github.com/Juraci-Neto/to-do-list-docker.git](https://github.com/Juraci-Neto/to-do-list-docker.git)
   cd to-do-list-docker
   ```

2. Suba todos os serviços com build:
   ```bash
   docker compose up --build -d
   ```

3. Verifique se todos os contêineres estão em execução e saudáveis:
   ```bash
   docker compose ps
   ```

## Endereços de Acesso

- **Front-end (React):** `http://localhost:8080`
- **API (via Nginx Load Balancer):** `http://localhost:3000/tarefas`

### Conexão externa ao MySQL (Workbench / DBeaver)
- **Host:** `127.0.0.1` (ou `localhost`)
- **Porta:** `3307`
- **Usuário:** `root`
- **Senha:** `rootpassword`
- **Database:** `todo_db`

## Comandos Úteis

```bash
# Visualizar logs das instâncias da API (para conferir o balanceamento de carga)
docker compose logs -f app1 app2 app3 app4

# Acessar o terminal do MySQL diretamente no contêiner
docker exec -it mysql-todo-db mysql -u root -prootpassword todo_db

# Parar os contêineres (mantendo os dados salvos no volume)
docker compose down

# Parar os contêineres e resetar o banco de dados (apaga o volume)
docker compose down -v
```

## Estrutura de Pastas

```text
.
├── back-end/          # API Node.js + Express e Dockerfile
├── front-end/         # Interface React (Vite) e Dockerfile
├── mysql-init/        # Script SQL inicial (criação da tabela e dados)
├── nginx/             # Configuração do Nginx como Load Balancer
├── docker-compose.yml # Orquestração dos serviços e rede
└── README.md
```
