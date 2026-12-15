import { pool } from '../config/database.js'

// Consulta base: traz o produto e o nome da categoria dele.
// INNER JOIN porque todo produto tem categoria (categoria_id NOT NULL).
const SELECT_PRODUTO = `
    SELECT p.*, c.nome AS categoria
    FROM produtos p
    INNER JOIN categorias c ON c.id = p.categoria_id
`;

//*PESQUISA TODOS OS PRODUTOS(GetAll)
export async function findAll() {
    const [rows] = await pool.query(`${SELECT_PRODUTO} ORDER BY p.id`);
    return rows;
}

//*PESQUISA O PRODUTO PELO ID(GetByID)
export async function findById(id) {
    const [rows] = await pool.query(`${SELECT_PRODUTO} WHERE p.id = ?`, [id]);
    return rows[0];
}

//CRIA UM PRODUTO(POST)
// Campos opcionais chegam como undefined; o mysql2 rejeita undefined, então viram null.
export async function create({ nome, descricao, preco, preco_antigo, estoque, imagem_url, categoria_id }) {
    const [result] = await pool.query(
        `INSERT INTO produtos
            (nome, descricao, preco, preco_antigo, estoque, imagem_url, categoria_id)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
            nome,
            descricao ?? null,
            preco,
            preco_antigo ?? null,
            estoque ?? 0,
            imagem_url ?? null,
            categoria_id
        ]
    );
    return findById(result.insertId);
}

//ATUALIZA UM PRODUTO(PUT)
// PUT substitui o produto inteiro: campo opcional não enviado vira null.
export async function update(id, { nome, descricao, preco, preco_antigo, estoque, imagem_url, categoria_id }) {
    const [result] = await pool.query(
        `UPDATE produtos
            SET nome = ?, descricao = ?, preco = ?, preco_antigo = ?,
                estoque = ?, imagem_url = ?, categoria_id = ?
          WHERE id = ?`,
        [
            nome,
            descricao ?? null,
            preco,
            preco_antigo ?? null,
            estoque ?? 0,
            imagem_url ?? null,
            categoria_id,
            id
        ]
    );
    return result.affectedRows > 0;
}

//DELETE UM PRODUTO(DELETE)
export async function remove(id) {
    const [result] = await pool.query('DELETE FROM produtos WHERE id = ?', [id]);
    return result.affectedRows > 0;
}