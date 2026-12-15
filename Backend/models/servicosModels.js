import { pool } from '../config/database.js'

//Pesquisa todos os serviços(GetAll)
export async function findAll() {
    const [rows] = await pool.query('SELECT * FROM servicos');
    return rows;
}

//Pesquisa o serviço pelo ID(GetByID)
export async function findById(id) {
    const [rows] = await pool.query('SELECT * FROM servicos WHERE id = ?', [id])
    return rows[0];
}

//Cria o serviço(Post)
export async function create({nome, preco, descricao}) {
    const [result] = await pool.query(
        'INSERT INTO servicos (nome, preco, descricao) VALUES (?, ?, ?)', [nome, preco, descricao]
    );
    return findById(result.insertId);
}

//Atualiza o serviço(Put)
export async function update(id, {nome, preco, descricao}) {
    const [result] = await pool.query(
        'UPDATE servicos SET nome = ?, preco = ?, descricao = ? WHERE id = ?', [nome, preco, descricao, id]
    );

    return result.affectedRows > 0;
}

//Delete o serviço(Delete)
export async function remove(id) {
    const [result] = await pool.query(
        'DELETE FROM servicos WHERE id = ?', [id]
    );
    return result.affectedRows > 0;
}
