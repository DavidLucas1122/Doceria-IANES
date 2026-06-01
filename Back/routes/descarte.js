const express = require("express");
const router = express.Router();
const cors = require("cors");
const bodyParser = require("body-parser");
const controllerDescarte = require("../controller/descarte/controller_descarte");

// onde ver produto trocar por descarte

const bodyParserJSON = bodyParser.json();

router.get("/", cors(), async function (request, response) {
  let descarte = await controllerDescarte.listarDescartes();

  console.log(descarte);
  response.status(descarte.status_code);
  response.json(descarte);
});

router.get("/:id", cors(), async function (request, response) {
  let idDescarte = request.params.id;

  let descarte = await controllerDescarte.buscarDescarteId(idDescarte);

  response.status(descarte.status_code);
  response.json(descarte);
});

router.post("/", cors(), bodyParserJSON, async function (request, response) {
  let dadosBody = request.body;

  let contentType = request.headers["content-type"];

  let descarte = await controllerDescarte.inserirDescarte(
    dadosBody,
    contentType,
  );

  response.status(descarte.status_code);
  response.json(descarte);
});

router.put("/:id", cors(), bodyParserJSON, async function (request, response) {
  let dadosBody = request.body;

  let idDescarte = request.params.id;

  let contentType = request.headers["content-type"];

  let descarte = await controllerDescarte.atualizarDescarte(
    dadosBody,
    idDescarte,
    contentType,
  );

  response.status(descarte.status_code);
  response.json(descarte);
});

router.delete("/:id", cors(), async function (request, response) {
  let id = request.params.id;

  let descarte = await controllerDescarte.excluirDescarte(id);

  response.status(descarte.status_code);
  response.json(descarte);
});

module.exports = router;
