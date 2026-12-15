import express from 'express';
import produtoRoutes from './routers/produtoRouters.js';
import clienteRoutes from './routers/clienteRouters.js';
import funcionarioRoutes from './routers/funcionariosRouters.js';
import servicosRoutes from './routers/servicosRouters.js';

const app = express();

app.use(express.json());

// Rota de teste que existia no index.js (antes nunca respondia)
app.get('/teste', (req, res) => {
    console.log('teste');
    res.send('teste');
});

app.use(produtoRoutes);
app.use(clienteRoutes);
app.use(funcionarioRoutes);
app.use(servicosRoutes);

app.listen(3000, () => console.log('Servidor rodando na porta 3000'));
