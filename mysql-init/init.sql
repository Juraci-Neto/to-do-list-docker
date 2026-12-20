CREATE DATABASE IF NOT EXISTS todo_db;
USE todo_db;

CREATE TABLE IF NOT EXISTS tarefas (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    texto VARCHAR(255) NOT NULL,
    concluida BOOLEAN DEFAULT FALSE,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO tarefas (id, texto, concluida) VALUES
(1361434473096, 'Configurar a API Node.js com Express e MySQL', TRUE),
(1461434473096, 'Testar a busca de dados no componente App.jsx', FALSE),
(1561434473096, 'Começar a estilização dos componentes com Bootstrap', FALSE);