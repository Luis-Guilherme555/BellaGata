import * as funcionariosModel from "../models/funcionariosModels.js";

//Espera que o get de funcionario seja chamado e entrega por fim os produtos
//Se a busca der errada, passa o erro 500 avisando ao backend.
export async function listar(req, res) {
    try {
        const funcionario = await funcionariosModel.findAll();
        res.json(funcionario);
    } catch (err) {
        console.error(err)
        res.status(500).json({ Erro: 'Erro ao buscar funcionarios'})
    }
}

//Espera que o get de funcionario por id seja chamado e entrega por fim o serviço chamado.
//Valida também que se caso o funcionario não exista, passa o erro 400 dizendo que não encontrou produto.
//Se a busca der errada, passa o erro 500 avisando ao backend.
export async function buscarPorId(req, res) {
    try {
        const id = Number(req.params.id);
        const funcionario = await funcionariosModel.findById(id);

        if(!funcionario){
            return res.status(400).json({ Erro: 'Funcionário não encontrado'})
        }

        res.json(funcionario);
    } catch (error) {
      res.status(500).json({ Erro: 'Erro ao buscar funcionário'})  
    }
}

//Aqui é pego os itens do corpo da requisição para criar o funcionario.
//É passada a validação para saber se nome, cargo e salario existem. 
//Se a busca der errada, passa o erro 500 avisando ao backend.
export async function criar(req, res) {
    try {
        const { nome, cargo, salario } = req.body;

        if(!nome || !cargo){
            return res.status(400).json({ Erro: 'nome e cargo são obrigatórios'})
        }

        if(salario == null || salario < 0){
            return res.status(400).json({ Erro: 'salário não pode ser menor que 0 e deve existir'})
        }

        const novoFuncionario = await funcionariosModel.create({ nome, cargo, salario: salario ?? 0})
        res.status(201).json(novoFuncionario);

    } catch (err) {
        console.error(err);
        res.status(500).json({ erro: 'Erro ao criar funcionário'})
    }
}

//Aqui é pego o funcionario já criado e é feita a atualização dele.
//São passadas as validações para que nome, cargo e salário sejam atualizados e para ver se funcionario existe.
//Se a busca der errada, passa o erro 500 avisando ao backend.
export async function atualizar(req, res) {
    try {
        const id = Number(req.params.id);
        const {nome, cargo, salario} = req.body;

         if(!nome || !cargo){
            return res.status(400).json({ Erro: 'nome e cargo são obrigatórios'})
        }

        if(salario == null || salario < 0){
            return res.status(400).json({ Erro: 'salário não pode ser menor que 0 e deve existir'})
        }

        const atualizado = await funcionariosModel.update(id, {nome, cargo, salario: salario ?? 0})

        if(!atualizado){
            return res.status(404).json({ erro: 'Funcionário não encontrado'})
        }

        res.json({ mensagem: 'Funcionário atualizado'});
    } catch (err) {
        console.error(err);
        res.status(500).json({ erro: 'Erro ao atualizar funcionário'})
    }
}

//Aqui o funcionarios é deletada pelo id dele.
//É passada uma validação aonde é verificado se existe mesmo o funcionario.
//Se a busca der errada, passa o erro 500 avisando ao backend.
export async function deletar(req, res) {
    try {
        const id = Number(req.params.id);
        const removido = await funcionariosModel.remove(id);

        if(!removido){
            return res.status(404).json({ erro: 'Funcionário não encontrado'});
        }

        res.status(204).send();
    } catch (error) {
        console.error(error);
        res.status(500).json({ erro: 'Erro ao deletar funcionário'})
    }
}