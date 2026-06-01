const { json } = require("body-parser");

const usuarioDAO = require("../../model/DAO/usuario");

const MESSAGE_DEFAULT = require("../modulo/config_messages");

const listarUsarios = async function () {
  let MESSAGE = JSON.parse(JSON.stringify(MESSAGE_DEFAULT));

  try {
    let result = await usuarioDAO.getSelectAllUsers();

    if (result) {
      if (result.length > 0) {
        MESSAGE.HEADER.status = MESSAGE.SUCCESS_REQUEST.status;
        MESSAGE.HEADER.status_code = MESSAGE.SUCCESS_REQUEST.status_code;
        MESSAGE.HEADER.response.users = result;

        return MESSAGE.HEADER;
      } else {
        return MESSAGE.ERROR_NOT_FOUND;
      }
    } else {
      return MESSAGE.ERROR_INTERNAL_SERVER_MODEL;
    }
  } catch (error) {
    console.log(error);
    return MESSAGE.ERROR_INTERNAL_SERVER_CONTROLLER;
  }
};

const buscarUsuarioId = async function (id) {
  let MESSAGE = JSON.parse(JSON.stringify(MESSAGE_DEFAULT));

  try {
    if (id == "" || id == undefined || isNaN(id) || id <= 0) {
      MESSAGE.ERROR_REQUIRED_FIELDS.invalid_fields = ["id"];
      return MESSAGE.ERROR_REQUIRED_FIELDS;
    }

    let result = await usuarioDAO.getSelectUserById(id);

    if (result) {
      if (result.length > 0) {
        MESSAGE.HEADER.status = MESSAGE.SUCCESS_REQUEST.status;
        MESSAGE.HEADER.status_code = MESSAGE.SUCCESS_REQUEST.status_code;
        MESSAGE.HEADER.response.users = result;

        return MESSAGE.HEADER;
      } else {
        return MESSAGE.ERROR_NOT_FOUND;
      }
    } else {
      return MESSAGE.ERROR_INTERNAL_SERVER_MODEL;
    }
  } catch (error) {
    return MESSAGE.ERROR_INTERNAL_SERVER_CONTROLLER;
  }
};

const inserirUsuario = async function (usuario, contentType) {
  let MESSAGE = JSON.parse(JSON.stringify(MESSAGE_DEFAULT));

  try {
    if (String(contentType).toUpperCase() == "APPLICATION/JSON") {
      let validarDados = await validarCampos(usuario);

      if (!validarDados) {
        let result = await usuarioDAO.setInsertUser(usuario);

        if (result) {
          let lastIsUser = await usuarioDAO.getSelectLastIdUser();

          if (lastIsUser) {
            usuario.id = lastIsUser;
            MESSAGE.HEADER.status = MESSAGE.SUCCESS_CREATED_ITEM.status;
            // prettier-ignore
            MESSAGE.HEADER.status_code = MESSAGE.SUCCESS_CREATED_ITEM.status_code;
            MESSAGE.HEADER.MESSAGE = MESSAGE.SUCCESS_CREATED_ITEM.message;
            delete usuario.senha;
            MESSAGE.HEADER.response.users = usuario;

            return MESSAGE.HEADER;
          } else {
            return MESSAGE.ERROR_INTERNAL_SERVER_MODEL;
          }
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

const loginUsuario = async function (usuario, contentType) {
  let MESSAGE = JSON.parse(JSON.stringify(MESSAGE_DEFAULT));

  try {
    if (String(contentType).toUpperCase() == "APPLICATION/JSON") {
      let result = await usuarioDAO.loginUser(usuario);

      if (result) {
        MESSAGE.HEADER.status = MESSAGE.SUCCESS_LOGIN.status;
        MESSAGE.HEADER.status_code = MESSAGE.SUCCESS_LOGIN.status_code;
        MESSAGE.HEADER.MESSAGE = MESSAGE.SUCCESS_LOGIN.message;
        delete usuario.senha;
        MESSAGE.HEADER.response.users = result;

        return MESSAGE.HEADER;
      } else {
        return MESSAGE.ERROR_INVALID_LOGIN;
      }
    } else {
      return MESSAGE.ERROR_CONTENT_TYPE;
    }
  } catch (error) {
    console.log(error);
    return MESSAGE.ERROR_INTERNAL_SERVER_CONTROLLER;
  }
};

const atualizarUsuario = async function (usuario, id, contentType) {
  let MESSAGE = JSON.parse(JSON.stringify(MESSAGE_DEFAULT));

  try {
    if (String(contentType).toUpperCase() == "APPLICATION/JSON") {
      let validarDados = await validarCampos(usuario);

      if (!validarDados) {
        let validarId = await buscarUsuarioId(id);

        if (validarId.status_code == 200) {
          usuario.id = parseInt(id);

          let result = await usuarioDAO.setUpdateUser(usuario);

          if (result) {
            MESSAGE.HEADER.status = MESSAGE.SUCCESS_UPDATED_ITEM.status;
            // prettier-ignore
            MESSAGE.HEADER.status_code = MESSAGE.SUCCESS_UPDATED_ITEM.status_code;
            MESSAGE.HEADER.MESSAGE = MESSAGE.SUCCESS_UPDATED_ITEM.message;
            delete usuario.senha;
            MESSAGE.HEADER.response.users = usuario;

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

const excluirUsuario = async function (id) {
  let MESSAGE = JSON.parse(JSON.stringify(MESSAGE_DEFAULT));

  try {
    let validarId = await buscarUsuarioId(id);

    if (validarId.status_code == 200) {
      let result = await usuarioDAO.deleteUser(id);

      if (result) {
        MESSAGE.HEADER.status = MESSAGE.SUCCESS_DELETED_ITEM.status;
        // prettier-ignore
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

const validarCampos = async function (usuario) {
  let MESSAGE = JSON.parse(JSON.stringify(MESSAGE_DEFAULT));

  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (
    usuario.nome == "" ||
    usuario.nome == undefined ||
    usuario.nome.length > 100 ||
    usuario.nome == null
  ) {
    MESSAGE.ERROR_REQUIRED_FIELDS.invalid_fields = ["nome"];
    return MESSAGE.ERROR_REQUIRED_FIELDS;
  } else if (
    usuario.email == "" ||
    usuario.email == undefined ||
    usuario.email.length > 100 ||
    usuario.email == null ||
    !regexEmail.test(usuario.email)
  ) {
    MESSAGE.ERROR_REQUIRED_FIELDS.invalid_fields = ["email"];
    return MESSAGE.ERROR_REQUIRED_FIELDS;
  } else if (
    usuario.senha == "" ||
    usuario.senha == undefined ||
    usuario.senha.length > 100 ||
    usuario.senha == null
  ) {
    MESSAGE.ERROR_REQUIRED_FIELDS.invalid_fields = ["senha"];
    return MESSAGE.ERROR_REQUIRED_FIELDS;
  } else if (await usuarioDAO.getSelectByEmail(usuario.email)) {
    MESSAGE.ERROR_REQUIRED_FIELDS.invalid_fields = ["Email já cadastrado"];
    return MESSAGE.ERROR_REQUIRED_FIELDS;
  } else {
    return false;
  }
};

module.exports = {
  listarUsarios,
  buscarUsuarioId,
  inserirUsuario,
  loginUsuario,
  atualizarUsuario,
  excluirUsuario,
};
