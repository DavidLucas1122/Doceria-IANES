const { json } = require("body-parser");
const produtoDAO = require("../../model/DAO/produto");
const MESSAGE_DEFAULT = require("../modulo/config_messages");

const listarProdutos = async function () {
  let MESSAGE = JSON.parse(JSON.stringify(MESSAGE_DEFAULT));

  try {
    let result = await produtoDAO.getSelectAllProducts();

    if (result) {
      if (result.length > 0) {
        MESSAGE.HEADER.status = MESSAGE.SUCCESS_REQUEST.status;
        MESSAGE.HEADER.status_code = MESSAGE.SUCCESS_REQUEST.status_code;
        MESSAGE.HEADER.response.products = result;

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

const buscarProdutoId = async function (id) {
  let MESSAGE = JSON.parse(JSON.stringify(MESSAGE_DEFAULT));

  try {
    if (id == "" || id == undefined || isNaN(id) || id <= 0) {
      MESSAGE.ERROR_REQUIRED_FIELDS.invalid_fields = ["id"];
      return MESSAGE.ERROR_REQUIRED_FIELDS;
    }

    let result = await produtoDAO.getSelectProductById(id);

    if (result) {
      if (result.length > 0) {
        MESSAGE.HEADER.status = MESSAGE.SUCCESS_REQUEST.status;
        MESSAGE.HEADER.status_code = MESSAGE.SUCCESS_REQUEST.status_code;
        MESSAGE.HEADER.response.products = result;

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

const inserirProduto = async function (produto, contentType) {
  let MESSAGE = JSON.parse(JSON.stringify(MESSAGE_DEFAULT));

  try {
    if (String(contentType).toUpperCase() == "APPLICATION/JSON") {
      let validarDados = await validarCampos(produto);

      if (!validarDados) {
        let result = await produtoDAO.setInsertProduct(produto);

        if (result) {
          let lastIsProduto = await produtoDAO.getSelectLastIdProduct();

          if (lastIsProduto) {
            produto.id = lastIsProduto;
            MESSAGE.HEADER.status = MESSAGE.SUCCESS_CREATED_ITEM.status;
            // prettier-ignore
            MESSAGE.HEADER.status_code = MESSAGE.SUCCESS_CREATED_ITEM.status_code;
            MESSAGE.HEADER.MESSAGE = MESSAGE.SUCCESS_CREATED_ITEM.message;
            MESSAGE.HEADER.response.products = produto;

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
    return MESSAGE.ERROR_INTERNAL_SERVER_CONTROLLER;
  }
};

const atualizarProduto = async function (produto, id, contentType) {
  let MESSAGE = JSON.parse(JSON.stringify(MESSAGE_DEFAULT));

  try {
    if (String(contentType).toUpperCase() == "APPLICATION/JSON") {
      let validarDados = await validarCampos(produto);

      if (!validarDados) {
        let validarId = await buscarProdutoId(id);

        if (validarId.status_code == 200) {
          produto.id = parseInt(id);

          let result = await produtoDAO.setUpdateProduct(produto);

          if (result) {
            MESSAGE.HEADER.status = MESSAGE.SUCCESS_UPDATED_ITEM.status;
            // prettier-ignore
            MESSAGE.HEADER.status_code = MESSAGE.SUCCESS_UPDATED_ITEM.status_code;
            MESSAGE.HEADER.MESSAGE = MESSAGE.SUCCESS_UPDATED_ITEM.message;
            MESSAGE.HEADER.response.products = produto;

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
    return MESSAGE.ERROR_INTERNAL_SERVER_CONTROLLER;
  }
};

const excluirProduto = async function (id) {
  let MESSAGE = JSON.parse(JSON.stringify(MESSAGE_DEFAULT));

  try {
    let validarId = await buscarProdutoId(id);

    if (validarId.status_code == 200) {
      let result = await produtoDAO.deleteProduct(id);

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
    return MESSAGE.ERROR_INTERNAL_SERVER_CONTROLLER;
  }
};

const validarCampos = async function (produto) {
  let MESSAGE = JSON.parse(JSON.stringify(MESSAGE_DEFAULT));

  if (
    produto.nome == "" ||
    produto.nome == undefined ||
    produto.nome.length > 100 ||
    produto.nome == null
  ) {
    MESSAGE.ERROR_REQUIRED_FIELDS.invalid_fields = ["nome"];
    return MESSAGE.ERROR_REQUIRED_FIELDS;
  } else if (
    produto.recheio == "" ||
    produto.recheio == undefined ||
    produto.recheio.length > 100 ||
    produto.recheio == null
  ) {
    MESSAGE.ERROR_REQUIRED_FIELDS.invalid_fields = ["recheio"];
    return MESSAGE.ERROR_REQUIRED_FIELDS;
  } else if (
    produto.cobertura == "" ||
    produto.cobertura == undefined ||
    produto.cobertura.length > 100 ||
    produto.cobertura == null
  ) {
    MESSAGE.ERROR_REQUIRED_FIELDS.invalid_fields = ["cobertura"];
    return MESSAGE.ERROR_REQUIRED_FIELDS;
  } else if (
    produto.massa == "" ||
    produto.massa == undefined ||
    produto.massa.length > 100
  ) {
    MESSAGE.ERROR_REQUIRED_FIELDS.invalid_fields = ["massa"];
    return MESSAGE.ERROR_REQUIRED_FIELDS;
  } else if (
    produto.peso == "" ||
    produto.peso == undefined ||
    produto.peso.length > 6 ||
    produto.peso == null
  ) {
    MESSAGE.ERROR_REQUIRED_FIELDS.invalid_fields = ["peso"];
    return MESSAGE.ERROR_REQUIRED_FIELDS;
  } else if (
    produto.preco == "" ||
    produto.preco == undefined ||
    produto.preco.length > 10 ||
    produto.preco == null
  ) {
    MESSAGE.ERROR_REQUIRED_FIELDS.invalid_fields = ["preco"];
    return MESSAGE.ERROR_REQUIRED_FIELDS;
  } else if (
    produto.data_validade == "" ||
    produto.data_validade == undefined
  ) {
    MESSAGE.ERROR_REQUIRED_FIELDS.invalid_fields = ["data_validade"];
    return MESSAGE.ERROR_REQUIRED_FIELDS;
  } else if (
    produto.status == "" ||
    produto.status == undefined ||
    produto.status.length > 20 ||
    produto.status == null
  ) {
    MESSAGE.ERROR_REQUIRED_FIELDS.invalid_fields = ["status"];
    return MESSAGE.ERROR_REQUIRED_FIELDS;
  } else if (
    produto.porcao == "" ||
    produto.porcao == undefined ||
    produto.porcao.length > 50 ||
    produto.porcao == null
  ) {
    MESSAGE.ERROR_REQUIRED_FIELDS.invalid_fields = ["porcao"];
    return MESSAGE.ERROR_REQUIRED_FIELDS;
  } else {
    return false;
  }
};

module.exports = {
  listarProdutos,
  buscarProdutoId,
  inserirProduto,
  atualizarProduto,
  excluirProduto,
  validarCampos,
};

const tester = async () => {
  const produtos = await excluirProduto("9");
};

tester();
