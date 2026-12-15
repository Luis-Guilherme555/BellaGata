import { Router } from 'express';
import * as clienteController from '../controller/clienteController.js';

const router = Router();

router.get('/clientes', clienteController.getClientes)
router.get('/clientes/:id', clienteController.buscarPorId)
router.post('/clientes', clienteController.criarCliente)
router.put('/clientes/:id', clienteController.atualizarCliente)
router.delete('/clientes/:id', clienteController.deletarCliente)

export default router;
