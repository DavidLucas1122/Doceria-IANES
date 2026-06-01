const express = require("express");
const router = express.Router();
const cors = require("cors");
const bodyParser = require("body-parser");
const controllerUsuario = require("../controller/usuario/controller_usuario");

const bodyParserJSON = bodyParser.json();

router.get("/", cors(), async function (request, response) {
  let usuario = await controllerUsuario.listarUsarios();

  response.status(usuario.status_code);
  response.json(usuario);
});

router.get("/:id", cors(), async function (request, response) {
  let idUsuario = request.params.id;

  let usuario = await controllerUsuario.buscarUsuarioId(idUsuario);

  response.status(usuario.status_code);
  response.json(usuario);
});

router.post("/", cors(), bodyParserJSON, async function (request, response) {
  let dadosBody = request.body;

  let contentType = request.headers["content-type"];

  let usuario = await controllerUsuario.inserirUsuario(dadosBody, contentType);
  response.status(usuario.status_code);
  response.json(usuario);
});

router.post(
  "/login",
  cors(),
  bodyParserJSON,
  async function (request, response) {
    let dadosBody = request.body;

    let contentType = request.headers["content-type"];

    let usuario = await controllerUsuario.loginUsuario(dadosBody, contentType);
    response.status(usuario.status_code);
    response.json(usuario);
  },
);

router.put("/:id", cors(), bodyParserJSON, async function (request, response) {
  let dadosBody = request.body;

  let idUsuario = request.params.id;

  let contentType = request.headers["content-type"];

  let usuario = await controllerUsuario.atualizarUsuario(
    dadosBody,
    idUsuario,
    contentType,
  );

  response.status(usuario.status_code);
  response.json(usuario);
});

router.delete("/:id", cors(), async function (request, response) {
  let id = request.params.id;

  let usuario = await controllerUsuario.excluirUsuario(id);

  response.status(usuario.status_code);
  response.json(usuario);
});

module.exports = router;
