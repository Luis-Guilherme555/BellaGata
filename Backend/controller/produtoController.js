import * as produtoModel from '../models/produtoModels.js';

//Espera que o get de produtos seja chamado e entrega por fim os produtos
//Se a busca der errada, passa o erro 500 avisando ao backend.
export async function listar(req, res) {
    try {
        const produtos = await produtoModel.findAll();
        res.json(produtos);
    }catch(err){
        console.error(err);
        res.status(500).json({ erro: 'Erro ao buscar produtos'});
    }
}

//Espera que o get de produtos por id seja chamado e entrega por fim o produto chamado.
//Valida também que se caso o produto não exista, passa o erro 400 dizendo que não encontrou produto.
//Se a busca der errada, passa o erro 500 avisando ao backend.
export async function buscarPorId(req, res){
    try{
        const id = Number(req.params.id);
        const produto = await produtoModel.findById(id);

        if(!produto){
            return res.status(400).json({erro: 'Produto não encontrado'});
        }

        res.json(produto);
    }catch(err){
        console.error(err);
        res.status(500).json({ erro: 'Erro ao buscar produto'})
    }
}

//Aqui é pego os itens do corpo da requisição para criar o produto.
//É passada a validação para saber se nome e preço existem.
//Há uma validação para saber se o estoque existe ou não.
//Se a busca der errada, passa o erro 500 avisando ao backend.
export async function criar(req, res){
    try {
       const { nome, preco, estoque } = req.body;
       
       if(!nome || preco == null){
        return res.status(400).json({ Erro: 'nome e preço são obrigatórios'});
       }

       if(estoque === null || estoque === undefined || estoque < 0){
        return res.status(400).json({ Erro: 'Estoque deve existir e não pode ser menor que 0'})
       }

       const novoProduto = await produtoModel.create({ nome, preco, estoque: estoque ?? 0})
       res.status(201).json(novoProduto);
    }catch(err) {
        console.error(err);
        res.status(500).json({ erro: 'Erro ao criar produto'});
    }
}

//Aqui é pego o produto já criado e é feita a atualização dele.
//São passadas as validações para que nome e preço sejam atualizados e para ver se produto existe.
//Se a busca der errada, passa o erro 500 avisando ao backend.
export async function atualizar(req, res){
    try{
        const id = Number(req.params.id);
        const {nome, preco, estoque} = req.body;

        if(!nome || preco == null){
            return res.status(400).json({ erro: 'nome e preco são obrigatórios'});
        }

        const atualizado = await produtoModel.update(id, {nome, preco, estoque: estoque ?? 0})

        if(!atualizado){
            return res.status(404).json({ erro: 'Produto não encontrado'})
        }

        res.json({ mensagem: 'Produto atualizado'});
    }catch(err){
        console.error(err);
        res.status(500).json({ erro: 'Erro ao atualizar produto'});
    }
}


//Aqui o produto é deletada pelo id dele.
//É passada uma validação aonde é verificado se existe mesmo o produto.
//Se a busca der errada, passa o erro 500 avisando ao backend.
export async function deletar(req, res){
    try {
        const id = Number(req.params.id);
        const removido = await produtoModel.remove(id);

        if(!removido){
            return res.status(404).json({ erro: 'Produto não encontrado'});
        }
        res.status(204).send();
    }catch(err) {
        console.error(err);
        res.status(500).json({ erro: 'Erro ao deletar produto'});
    }
}