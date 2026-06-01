const express = require("express");
const router = express.Router();
const cors = require("cors");
const bodyParser = require("body-parser");
const controllerProduto = require("../controller/produto/controller_produto");

// onde ver usuario trocar por produto

const bodyParserJSON = bodyParser.json();

router.get("/", cors(), async function (request, response) {
  let produto = await controllerProduto.listarProdutos();

  console.log(produto);
  response.status(produto.status_code);
  response.json(produto);
});

router.get("/:id", cors(), async function (request, response) {
  let idProduto = request.params.id;

  let produto = await controllerProduto.buscarProdutoId(idProduto);

  response.status(produto.status_code);
  response.json(produto);
});

router.post("/", cors(), bodyParserJSON, async function (request, response) {
  let dadosBody = request.body;

  let contentType = request.headers["content-type"];

  let produto = await controllerProduto.inserirProduto(dadosBody, contentType);
  response.status(produto.status_code);
  response.json(produto);
});

router.post(
  "/upload",
  cors(),
  bodyParserJSON,
  async function (request, response) {
    let dadosBody = request.body;
  },
);

router.put("/:id", cors(), bodyParserJSON, async function (request, response) {
  let dadosBody = request.body;

  let idProduto = request.params.id;

  let contentType = request.headers["content-type"];

  let produto = await controllerProduto.atualizarProduto(
    dadosBody,
    idProduto,
    contentType,
  );

  response.status(produto.status_code);
  response.json(produto);
});

router.delete("/:id", cors(), async function (request, response) {
  let id = request.params.id;

  let produto = await controllerProduto.excluirProduto(id);

  response.status(produto.status_code);
  response.json(produto);
});

module.exports = router;
