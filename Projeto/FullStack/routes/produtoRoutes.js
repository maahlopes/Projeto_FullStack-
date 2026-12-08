//Importar o Express para criar as rotas da API
const express = require('express');

// Criar um reteador separado para os endpoints de produtos
const router = express.Router()

//Importar o controller que executara cada operacao
const ProdutoController = require('../controllers/produtoController');

//Associa cada metodo HTTP a sua funcao no controller
//GET, GET, POST, PUT, DELETE
router.get('/', ProdutoController.listar);
router.get('/:id', ProdutoController.buscarPorId);
router.post('/', ProdutoController.criar); 
router.put("/:id", ProdutoController.atualizar);
router.delete("/:id", ProdutoController.excluir);

//Exportar as  rotas para serem utilizadas pelo servidor principal
module.exports = router;