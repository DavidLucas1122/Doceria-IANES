const db = require("../../database/connection");

const getSelectAllProducts = async function () {
  try {
    let sql = `select * from tbl_produto order by id_produto;`;
    let result = await db.raw(sql);

    if (result && result[0].length > 0) return result[0];
    else return false;
  } catch (error) {
    return false;
  }
};

const getSelectProductById = async function (id_produto) {
  try {
    let sql = `select * from tbl_produto where id_produto = ${id_produto};`;
    let result = await db.raw(sql);

    if (result && result[0].length > 0) return result[0];
    else return false;
  } catch (error) {
    return false;
  }
};

const setInsertProduct = async function (produto) {
  try {
    let sql = `insert into tbl_produto (nome, recheio, cobertura, massa, peso, preco, data_validade, status, porcao, id_usuario) values ('${produto.nome}', '${produto.recheio}', '${produto.cobertura}', '${produto.massa}', ${produto.peso}, ${produto.preco}, '${produto.data_validade}', '${produto.status}', '${produto.porcao}', ${produto.id_usuario});`;
    let result = await db.raw(sql);

    if (result && result[0].affectedRows > 0) return true;
    else return false;
  } catch (error) {
    return false;
  }
};

const setUpdateProduct = async function (produto) {
  try {
    let sql = `update tbl_produto set nome = '${produto.nome}', recheio = '${produto.recheio}', cobertura = '${produto.cobertura}', massa = '${produto.massa}', peso = ${produto.peso}, preco = ${produto.preco}, data_validade = '${produto.data_validade}', status = '${produto.status}', porcao = '${produto.porcao}', id_usuario = ${produto.id_usuario} where id_produto = ${produto.id};`;
    let result = await db.raw(sql);

    if (result && result[0].affectedRows > 0) return true;
    else return false;
  } catch (error) {
    return false;
  }
};

const deleteProduct = async function (id_produto) {
  try {
    let sql = `delete from tbl_produto where id_produto = ${id_produto};`;
    let result = await db.raw(sql);

    if (result && result[0].affectedRows > 0) return true;
    else return false;
  } catch (error) {
    return false;
  }
};

const getSelectLastIdProduct = async function () {
  try {
    let sql = `select id_produto from tbl_produto order by id_produto desc limit 1;`;
    let result = await db.raw(sql);

    if (result && result[0].length > 0) return result[0][0].id_produto;
    else return false;
  } catch (error) {
    return false;
  }
};

module.exports = {
  getSelectAllProducts,
  getSelectProductById,
  setInsertProduct,
  setUpdateProduct,
  deleteProduct,
  getSelectLastIdProduct,
};
