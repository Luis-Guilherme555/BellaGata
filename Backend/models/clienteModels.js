import { pool } from '../config/database.js'

//*  PESQUISAR TODOS OS CLIENTES
export const getClientes = async () => {
    const [rows] = await pool.query('SELECT * FROM clientes');
    return rows;
}

//*  PESQUISAR CLIENTE POR ID
export const getClienteById = async (id) => {
    const [rows] = await pool.query('SELECT * FROM clientes WHERE id = ?', [id]);
    return rows[0];
}

//*  CRIAR CLIENTE
export const createCliente = async (cliente) => {
    const { nome, email, telefone, cpf, cep } = cliente;
    const [result] = await pool.query('INSERT INTO clientes (nome, email, telefone, cpf, cep) VALUES (?, ?, ?, ?, ?)', [nome, email, telefone, cpf, cep]);
    return { id: result.insertId, ...cliente };
}

//*  ATUALIZAR CLIENTE */
export const updateCliente = async (id, cliente) => {
    const { nome, email, telefone, cpf, cep } = cliente;
    await pool.query('UPDATE clientes SET nome = ?, email = ?, telefone = ?, cpf = ?, cep = ? WHERE id = ?', [nome, email, telefone, cpf, cep, id]);
    return { id, ...cliente };
}

//*  REMOVER CLIENTE */
export const deleteCliente = async (id) => {
    await pool.query('DELETE FROM clientes WHERE id = ?', [id]);
    return { message: 'Cliente deleted successfully' };
}
