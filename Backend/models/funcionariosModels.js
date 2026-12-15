import { pool } from '../config/database.js'

//*  PESQUISAR TODOS OS FUNCIONÁRIOS
export async function findAll() {
    const [rows] = await pool.query('SELECT * FROM funcionarios');
    return rows;
}

//*  PESQUISAR FUNCIONÁRIO POR ID
export async function findById(id) {
    const [rows] = await pool.query('SELECT * FROM funcionarios WHERE id = ?', [id]);
    return rows[0];
}

//*  CRIAR FUNCIONÁRIO
export async function create(funcionario) {
    const { nome, cargo, salario } = funcionario;
    const [result] = await pool.query('INSERT INTO funcionarios (nome, cargo, salario) VALUES (?, ?, ?)', [nome, cargo, salario]);
    return { id: result.insertId, ...funcionario };
}
 //*  ATUALIZAR FUNCIONÁRIO */
export async function update(id, funcionario) {
    const { nome, cargo, salario } = funcionario;
    const [result] = await pool.query('UPDATE funcionarios SET nome = ?, cargo = ?, salario = ? WHERE id = ?', [nome, cargo, salario, id]);
    return result.affectedRows > 0;
}
//*  REMOVER FUNCIONÁRIO */
export async function remove(id) {
    const [result] = await pool.query('DELETE FROM funcionarios WHERE id = ?', [id]);
    return result.affectedRows > 0;
}
