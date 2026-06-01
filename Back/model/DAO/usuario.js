const db = require("../../database/connection");

const getSelectAllUsers = async function () {
  try {
    let sql = `select * from tbl_usuario order by id_usuario;`;
    let result = await db.raw(sql);

    if (result && result[0].length > 0) return result[0];
    else return false;
  } catch (error) {
    return false;
  }
};

const getSelectUserById = async function (id_usuario) {
  try {
    let sql = `select * from tbl_usuario where id_usuario = ${id_usuario};`;
    let result = await db.raw(sql);

    if (result && result[0].length > 0) return result[0];
    else return false;
  } catch (error) {
    return false;
  }
};

const setInsertUser = async function (usuario) {
  try {
    let sql = `insert into tbl_usuario (nome, email, senha) values ('${usuario.nome}', '${usuario.email}', '${usuario.senha}');`;
    let result = await db.raw(sql);

    if (result && result[0].affectedRows > 0) return true;
    else return false;
  } catch (error) {
    return false;
  }
};

const setUpdateUser = async function (usuario) {
  try {
    let sql = `update tbl_usuario set nome = '${usuario.nome}', email = '${usuario.email}', senha = '${usuario.senha}' where id_usuario = ${usuario.id};`;
    let result = await db.raw(sql);

    if (result && result[0].affectedRows > 0) return true;
    else return false;
  } catch (error) {
    return false;
  }
};

const deleteUser = async function (id_usuario) {
  try {
    let sql = `delete from tbl_usuario where id_usuario = ${id_usuario};`;
    let result = await db.raw(sql);

    if (result && result[0].affectedRows > 0) return true;
    else return false;
  } catch (error) {
    return false;
  }
};

const getSelectLastIdUser = async function () {
  try {
    let sql = `select id_usuario from tbl_usuario order by id_usuario desc limit 1;`;
    let result = await db.raw(sql);

    if (result && result[0].length > 0) return result[0][0].id_usuario;
    else return false;
  } catch (error) {
    return false;
  }
};

const getSelectByEmail = async function (email) {
  try {
    let sql = `select * from tbl_usuario where email = '${email}'`;

    let result = await db.raw(sql);

    if (result[0].length > 0) return result[0];
    else return false;
  } catch (error) {
    return false;
  }
};

const loginUser = async function (usuario) {
  try {
    let sql = `select * from tbl_usuario where email = '${usuario.email}' and senha = '${usuario.senha}'`;

    let result = await db.raw(sql);

    if (result[0].length > 0) return result[0];
    else return false;
  } catch (error) {
    return false;
  }
};

module.exports = {
  getSelectAllUsers,
  getSelectUserById,
  setInsertUser,
  setUpdateUser,
  deleteUser,
  getSelectLastIdUser,
  getSelectByEmail,
  loginUser,
};
