const express = require("express")
const router = express.Router()

//Importação do controller
const pedidosController = require("../controllers/pedidosController.js")

//Criando rotas

router.get("/",pedidosController.listar)

//pegar um só pedido
router.get("/:id",pedidosController.listarUmPedido)

//Criar um pedido
router.post("/",pedidosController.criarPedido)

module.exports = router

