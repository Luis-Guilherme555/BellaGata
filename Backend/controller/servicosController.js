import * as servicosModel from "../models/servicosModels.js";

//Espera que o get de serviço seja chamado e entrega por fim os produtos
//Se a busca der errada, passa o erro 500 avisando ao backend.
export async function listar(req, res) {
    try {
        const servico = await servicosModel.findAll();
        res.json(servico);
    } catch (err) {
        console.error(err)
        res.status(500).json({ Erro: 'Erro ao buscar serviços'})
    }
}

//Espera que o get de serviços por id seja chamado e entrega por fim o serviço chamado.
//Valida também que se caso o serviço não exista, passa o erro 400 dizendo que não encontrou produto.
//Se a busca der errada, passa o erro 500 avisando ao backend.
export async function buscarPorId(req, res) {
    try {
        const id = Number(req.params.id);
        const servico = await servicosModel.findById(id);

        if(!servico){
            return res.status(400).json({ Erro: 'Serviço não encontrado'})
        }

        res.json(servico);
    } catch (err) {
        console.error(err)
        res.status(500).json({ Erro: 'Erro ao buscar serviço'})
    }
}

//Aqui é pego os itens do corpo da requisição para criar o serviço.
//É passada a validação para saber se nome e preço existem. 
//Se a busca der errada, passa o erro 500 avisando ao backend.
export async function criar(req, res) {
    try {
        const { nome, preco, descricao} = req.body;

        if(!nome || preco == null || !descricao){
            return res.status(400).json({ Erro: 'nome, preço e descrição são obrigatórios'});
        }

        const novoServico = await servicosModel.create({ nome, preco, descricao });
        res.status(201).json(novoServico);
    } catch (err) {
        console.error(err);
        res.status(500).json({ Erro: 'Erro ao criar serviço'})
    }
       
}

//Aqui é pego o serviço já criado e é feita a atualização dele.
//São passadas as validações para que nome, preço e descrição sejam atualizados e para ver se serviço existe.
//Se a busca der errada, passa o erro 500 avisando ao backend.
export async function atualizar(req, res) {
    try {
        const id = Number(req.params.id);
        const { nome, preco, descricao} = req.body;

         if(!nome || preco == null || !descricao){
            return res.status(400).json({ Erro: 'nome, preço e descrição são obrigatórios'});
        }

        const atualizado = await servicosModel.update(id, {nome, preco, descricao});

        if(!atualizado){
            return res.status(404).json({ erro: 'Serviço não encontrado'});
        }

        res.json({ mensagem: 'Serviço atualizado'});
    } catch (err) {
        console.error(err);
        res.status(500).json({ Erro: 'Erro ao atualizar serviço'})
    }    
        
}

//Aqui o serviço é deletada pelo id dele.
//É passada uma validação aonde é verificado se existe mesmo o serviço.
//Se a busca der errada, passa o erro 500 avisando ao backend.
export async function deletar(req, res) {
    try {
        const id = Number(req.params.id);
        const removido = await servicosModel.remove(id);

        if(!removido){
            return res.status(404).json({ erro: 'Serviço não encontrado'})
        }

        res.status(204).send();
    } catch (err) {
        console.error(err);
        res.status(500).json({ erro: 'Erro ao deletar serviço'})
    }
}