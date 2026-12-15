import * as clienteModel from "../models/clienteModels.js";

export async function getClientes(req, res) {
  try {
    const clientes = await clienteModel.getClientes();
    res.json(clientes);
  } catch (error) {
    res.status(500).json({ Error: "Error ao buscar cliente" });
  } 

}

export async function buscarPorId(req, res) {
    try {
        const id = Number(req.params.id);
        const cliente = await clienteModel.getClienteById(id);

        if (!cliente) {
            return res.status(404).json({ Error: "Cliente não encontrado" });
        }

        res.json(cliente);
    }catch (error) {
        res.status(500).json({ Error: "Erro ao buscar cliente" });
    }  
}

export async function criarCliente(req, res) {
    try {
        const {  nome, email, telefone, cpf, cep } = req.body;

        if (!nome || !email || !telefone || !cpf || !cep) {
            return res.status(400).json({ Error: "Todos os campos são obrigatórios" });
        }

        if (!/^\d{11}$/.test(cpf)) {
            return res.status(400).json({ Error: "CPF inválido. Deve conter 11 dígitos numéricos." });
        }

        if (!/^\d{8}$/.test(cep)) {
            return res.status(400).json({ Error: "CEP inválido. Deve conter 8 dígitos numéricos." });
        }

        if (!/^\S+@\S+\.\S+$/.test(email)) {
            return res.status(400).json({ Error: "Email inválido." });
        }

        if (!/^\d{10,11}$/.test(telefone)) {
            return res.status(400).json({ Error: "Telefone inválido. Deve conter 10 ou 11 dígitos numéricos." });
        }

        if(nome.length < 3 || nome.length > 50) {
            return res.status(400).json({ Error: "Nome inválido. Deve conter entre 3 e 50 caracteres." });
        }

        if (/\d/.test(nome)){
            return res.status(400).json({ Error: "Nome inválido. Não deve conter números." });
        }

        const novoCliente = await clienteModel.createCliente({  nome, email, telefone, cpf, cep });
        res.status(201).json(novoCliente);

    }catch (error) {
        res.status(500).json({ Error: "Erro ao criar cliente" });
    }         

}


export async function atualizarCliente(req, res) {

    try {
        const id = Number(req.params.id);
        const { nome, email, telefone, cpf, cep } = req.body;

        if (!nome || !email || !telefone || !cpf || !cep) {
            return res.status(400).json({ Error: "Todos os campos são obrigatórios" });
        }

         if (!/^\d{11}$/.test(cpf)) {
            return res.status(400).json({ Error: "CPF inválido. Deve conter 11 dígitos numéricos." });
        }

        if (!/^\d{8}$/.test(cep)) {
            return res.status(400).json({ Error: "CEP inválido. Deve conter 8 dígitos numéricos." });
        }

        if (!/^\S+@\S+\.\S+$/.test(email)) {
            return res.status(400).json({ Error: "Email inválido." });
        }

        if (!/^\d{10,11}$/.test(telefone)) {
            return res.status(400).json({ Error: "Telefone inválido. Deve conter 10 ou 11 dígitos numéricos." });
        }

        if(nome.length < 3 || nome.length > 50) {
            return res.status(400).json({ Error: "Nome inválido. Deve conter entre 3 e 50 caracteres." });
        }

        if (/\d/.test(nome)){
            return res.status(400).json({ Error: "Nome inválido. Não deve conter números." });
        }

        const cliente = await clienteModel.getClienteById(id);

        if (!cliente) {
            return res.status(404).json({ Error: "Cliente não encontrado" });
        }

        const atualizado = await clienteModel.updateCliente(id, { nome, email, telefone, cpf, cep });
        res.json(atualizado);

    }catch (error) {
        res.status(500).json({ Error: "Erro ao atualizar cliente" });
    }

}

export async function deletarCliente(req, res) {
    try {
        const id = Number(req.params.id);
        const cliente = await clienteModel.getClienteById(id);

        if (!cliente) {
            return res.status(404).json({ Error: "Cliente não encontrado" });
        }

        const resultado = await clienteModel.deleteCliente(id);
        res.json(resultado);
    }
    catch (error) {
        res.status(500).json({ Error: "Erro ao deletar cliente" });
    }
}
