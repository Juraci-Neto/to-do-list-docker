const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');

const app = express();
const PORT = process.env.PORT || 3000;

// Configuração da conexão com o MySQL
const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'sua_senha',
    database: process.env.DB_NAME || 'todo_db',
    port: process.env.DB_PORT || 3306,
    allowPublicKeyRetrieval: true
};

// Pool de conexões
const pool = mysql.createPool(dbConfig);

app.use(cors());
app.use(express.json());

// ROTA 1: GET /tarefas (BUSCAR TODAS)
app.get('/tarefas', async (req, res) => {
    try {
        console.log('Requisição GET recebida em /tarefas');
        const [rows] = await pool.query('SELECT id, texto, concluida FROM tarefas ORDER BY criado_em DESC');
        
        // Converte o campo booleano do MySQL (TINYINT 0/1) para Boolean JS
        const tarefas = rows.map(t => ({
            ...t,
            concluida: Boolean(t.concluida)
        }));

        return res.json(tarefas);
    } catch (error) {
        console.error('Erro ao buscar tarefas:', error);
        return res.status(500).json({ erro: 'Erro interno no servidor ao buscar tarefas.' });
    }
});

// ROTA 2: POST /tarefas (CRIAR NOVA TAREFA)
app.post('/tarefas', async (req, res) => {
    const { texto } = req.body;

    if (!texto) {
        return res.status(400).json({ erro: 'O campo texto é obrigatório.' });
    }

    try {
        const [result] = await pool.query(
            'INSERT INTO tarefas (texto, concluida) VALUES (?, ?)',
            [texto, false]
        );

        const novaTarefa = {
            id: result.insertId,
            texto,
            concluida: false
        };

        return res.status(201).json(novaTarefa);
    } catch (error) {
        console.error('Erro ao criar tarefa:', error);
        return res.status(500).json({ erro: 'Erro interno no servidor ao criar tarefa.' });
    }
});

// ROTA 3: DELETE /tarefas/:id (EXCLUIR TAREFA)
app.delete('/tarefas/:id', async (req, res) => {
    const { id } = req.params;

    try {
        const [result] = await pool.query('DELETE FROM tarefas WHERE id = ?', [id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ erro: 'Tarefa não encontrada.' });
        }

        return res.status(204).send();
    } catch (error) {
        console.error('Erro ao excluir tarefa:', error);
        return res.status(500).json({ erro: 'Erro interno no servidor ao excluir tarefa.' });
    }
});

app.get('/', (req, res) => {
    res.send(`API de Tarefas rodando na porta ${PORT}`);
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});