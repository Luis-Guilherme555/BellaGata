import { Router } from 'express';
import * as funcionarioController from '../controller/funcionariosController.js';

const router = Router();

router.get('/funcionario/', funcionarioController.listar)
router.get('/funcionario/:id', funcionarioController.buscarPorId)
router.post('/funcionario/', funcionarioController.criar)
router.put('/funcionario/:id', funcionarioController.atualizar)
router.delete('/funcionario/:id', funcionarioController.deletar)

export default router;
