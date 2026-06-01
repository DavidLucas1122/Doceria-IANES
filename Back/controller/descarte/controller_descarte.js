const { json } = require("body-parser");

const descarteDAO = require("../../model/DAO/descarte");
const usuarioDAO = require("../../model/DAO/usuario");
const produtoDAO = require("../../model/DAO/produto");

const MESSAGE_DEFAULT = require("../modulo/config_messages");

const listarDescartes = async function () {
  let MESSAGE = JSON.parse(JSON.stringify(MESSAGE_DEFAULT));

  try {
    let result = await descarteDAO.getSelectAllDescarte();

    if (result) {
      MESSAGE.HEADER.status = MESSAGE.SUCCESS_REQUEST.status;
      MESSAGE.HEADER.status_code = MESSAGE.SUCCESS_REQUEST.status_code;
      MESSAGE.HEADER.response.descartes = result;

      return MESSAGE.HEADER;
    } else {
      return MESSAGE.ERROR_NOT_FOUND;
    }
  } catch (error) {
    console.log(error);
    return MESSAGE.ERROR_INTERNAL_SERVER_CONTROLLER;
  }
};

const buscarDescarteId = async function (id) {
  let MESSAGE = JSON.parse(JSON.stringify(MESSAGE_DEFAULT));

  try {
    if (id == "" || id == undefined || isNaN(id) || id <= 0) {
      MESSAGE.ERROR_REQUIRED_FIELDS.invalid_fields = ["id_descarte"];
      return MESSAGE.ERROR_REQUIRED_FIELDS;
    }

    let result = await descarteDAO.getSelectDescarteById(id);

    if (result) {
      MESSAGE.HEADER.status = MESSAGE.SUCCESS_REQUEST.status;
      MESSAGE.HEADER.status_code = MESSAGE.SUCCESS_REQUEST.status_code;
      MESSAGE.HEADER.response.descartes = result;

      return MESSAGE.HEADER;
    } else {
      return MESSAGE.ERROR_NOT_FOUND;
    }
  } catch (error) {
    return MESSAGE.ERROR_INTERNAL_SERVER_CONTROLLER;
  }
};

const inserirDescarte = async function (descarte, contentType) {
  let MESSAGE = JSON.parse(JSON.stringify(MESSAGE_DEFAULT));

  try {
    if (String(contentType).toUpperCase() == "APPLICATION/JSON") {
      let validarDados = await validarCampos(descarte);

      if (!validarDados) {
        let result = await descarteDAO.setInsertDescarte(descarte);

        if (result) {
          MESSAGE.HEADER.status = MESSAGE.SUCCESS_CREATED_ITEM.status;
          MESSAGE.HEADER.status_code = MESSAGE.SUCCESS_CREATED_ITEM.status_code;
          MESSAGE.HEADER.MESSAGE = MESSAGE.SUCCESS_CREATED_ITEM.message;
          MESSAGE.HEADER.response.descartes = descarte;

          return MESSAGE.HEADER;
        } else {
          return MESSAGE.ERROR_INTERNAL_SERVER_MODEL;
        }
      } else {
        return validarDados;
      }
    } else {
      return MESSAGE.ERROR_CONTENT_TYPE;
    }
  } catch (error) {
    console.log(error);
    return MESSAGE.ERROR_INTERNAL_SERVER_CONTROLLER;
  }
};

const atualizarDescarte = async function (descarte, id, contentType) {
  let MESSAGE = JSON.parse(JSON.stringify(MESSAGE_DEFAULT));

  try {
    if (String(contentType).toUpperCase() == "APPLICATION/JSON") {
      let validarDados = await validarCampos(descarte);

      if (!validarDados) {
        let validarId = await buscarDescarteId(id);

        if (validarId.status_code == 200) {
          descarte.id_descarte = parseInt(id);

          let result = await descarteDAO.updateDescarte(descarte);

          if (result) {
            MESSAGE.HEADER.status = MESSAGE.SUCCESS_UPDATED_ITEM.status;
            MESSAGE.HEADER.status_code =
              MESSAGE.SUCCESS_UPDATED_ITEM.status_code;
            MESSAGE.HEADER.MESSAGE = MESSAGE.SUCCESS_UPDATED_ITEM.message;
            MESSAGE.HEADER.response.descartes = descarte;

            return MESSAGE.HEADER;
          } else {
            return MESSAGE.ERROR_INTERNAL_SERVER_MODEL;
          }
        } else {
          return validarId;
        }
      } else {
        return validarDados;
      }
    } else {
      return MESSAGE.ERROR_CONTENT_TYPE;
    }
  } catch (error) {
    console.log(error);
    return MESSAGE.ERROR_INTERNAL_SERVER_CONTROLLER;
  }
};

const excluirDescarte = async function (id) {
  let MESSAGE = JSON.parse(JSON.stringify(MESSAGE_DEFAULT));

  try {
    let validarId = await buscarDescarteId(id);

    if (validarId.status_code == 200) {
      let result = await descarteDAO.deleteDescarte(id);

      if (result) {
        MESSAGE.HEADER.status = MESSAGE.SUCCESS_DELETED_ITEM.status;
        MESSAGE.HEADER.status_code = MESSAGE.SUCCESS_DELETED_ITEM.status_code;
        MESSAGE.HEADER.MESSAGE = MESSAGE.SUCCESS_DELETED_ITEM.message;

        return MESSAGE.HEADER;
      } else {
        return MESSAGE.ERROR_INTERNAL_SERVER_MODEL;
      }
    } else {
      return validarId;
    }
  } catch (error) {
    console.log(error);
    return MESSAGE.ERROR_INTERNAL_SERVER_CONTROLLER;
  }
};

const validarCampos = async function (descarte) {
  let MESSAGE = JSON.parse(JSON.stringify(MESSAGE_DEFAULT));

  if (
    descarte.data_descarte == "" ||
    descarte.data_descarte == undefined ||
    descarte.data_descarte == null
  ) {
    MESSAGE.ERROR_REQUIRED_FIELDS.invalid_fields = ["data_descarte"];
    return MESSAGE.ERROR_REQUIRED_FIELDS;
  } else if (
    descarte.id_usuario == "" ||
    descarte.id_usuario == undefined ||
    isNaN(descarte.id_usuario) ||
    descarte.id_usuario <= 0
  ) {
    MESSAGE.ERROR_REQUIRED_FIELDS.invalid_fields = ["id_usuario"];
    return MESSAGE.ERROR_REQUIRED_FIELDS;
  } else if (
    descarte.id_produto == "" ||
    descarte.id_produto == undefined ||
    isNaN(descarte.id_produto) ||
    descarte.id_produto <= 0
  ) {
    MESSAGE.ERROR_REQUIRED_FIELDS.invalid_fields = ["id_produto"];
    return MESSAGE.ERROR_REQUIRED_FIELDS;
  } else if (!(await usuarioDAO.getSelectUserById(descarte.id_usuario))) {
    MESSAGE.ERROR_REQUIRED_FIELDS.invalid_fields = ["Usuário inexistente"];
    return MESSAGE.ERROR_REQUIRED_FIELDS;
  } else if (!(await produtoDAO.getSelectProductById(descarte.id_produto))) {
    MESSAGE.ERROR_REQUIRED_FIELDS.invalid_fields = ["Produto inexistente"];
    return MESSAGE.ERROR_REQUIRED_FIELDS;
  } else {
    return false;
  }
};

module.exports = {
  listarDescartes,
  buscarDescarteId,
  inserirDescarte,
  atualizarDescarte,
  excluirDescarte,
};
