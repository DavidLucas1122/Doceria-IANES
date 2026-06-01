// campos no db id_descarte, data_descarte, id_usuario, id_produto

const db = require("../../database/connection");

const getSelectAllDescarte = async function () {
  try {
    let sql = `select * from tbl_descarte order by id_descarte;`;
    let result = await db.raw(sql);

    if (result && result[0].length > 0) return result[0];
    else return false;
  } catch (error) {
    return false;
  }
};

const getSelectDescarteById = async function (id_descarte) {
  try {
    let sql = `select * from tbl_descarte where id_descarte = ${id_descarte};`;
    let result = await db.raw(sql);
    if (result && result[0].length > 0) return result[0];
    else return false;
  } catch (error) {
    return false;
  }
};

const updateDescarte = async function (descarte) {
  try {
    let sql = `update tbl_descarte set data_descarte = '${descarte.data_descarte}', id_usuario = ${descarte.id_usuario}, id_produto = ${descarte.id_produto} where id_descarte = ${descarte.id_descarte};`;
    let result = await db.raw(sql);
    return result;
  } catch (error) {
    return false;
  }
};

const setInsertDescarte = async function (descarte) {
  try {
    let sql = `insert into tbl_descarte (data_descarte, id_usuario, id_produto) values ('${descarte.data_descarte}', ${descarte.id_usuario}, ${descarte.id_produto});`;
    let result = await db.raw(sql);
    return result;
  } catch (error) {
    return false;
  }
};

const deleteDescarte = async function (id_descarte) {
  try {
    let sql = `delete from tbl_descarte where id_descarte = ${id_descarte};`;
    let result = await db.raw(sql);
    if (result && result[0].affectedRows > 0) return true;
    else return false;
  } catch (error) {
    return false;
  }
};

module.exports = {
  getSelectAllDescarte,
  getSelectDescarteById,
  setInsertDescarte,
  updateDescarte,
  deleteDescarte,
};
