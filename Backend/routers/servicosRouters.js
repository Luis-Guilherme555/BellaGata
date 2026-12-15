import { Router } from 'express';
import * as servicosController from '../controller/servicosController.js'

const router = Router();

router.get('/servicos', servicosController.listar)
router.get('/servicos/:id', servicosController.buscarPorId)
router.post('/servicos', servicosController.criar)
router.put('/servicos/:id', servicosController.atualizar)
router.delete('/servicos/:id', servicosController.deletar)

export default router;
