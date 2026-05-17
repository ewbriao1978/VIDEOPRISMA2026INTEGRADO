const express = require('express');
const router = express.Router();

// Importa o controlador de funções
const funcController = require('../controllers/funcController');

router.get('/hello', funcController.hello);

router.get('/func', funcController.getFuncionarios);
router.get('/func/:id', funcController.getFuncionarioById);
router.post('/func', funcController.createFuncionario);
router.delete('/func/:id', funcController.deleteFuncionario);
router.put('/func/:id', funcController.updateFuncionario);


module.exports = router;