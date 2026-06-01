import { logarUsuario } from "../endpoints/usuario.js";

const emailInput = document.getElementById("email");
const senhaInput = document.getElementById("senha");
const loginButton = document.getElementById("login");
const erroDiv = document.querySelector(".erro");

async function fazerLogin() {
  const email = emailInput.value;
  const senha = senhaInput.value;

  erroDiv.style.display = "block";
  erroDiv.textContent = "";

  let validacao = validarCampos(email, senha);

  if (validacao === true) {
    try {
      const response = await logarUsuario(email, senha);

      localStorage.setItem(
        "usuarioLogado",
        JSON.stringify(response.response.users[0]),
      );
      window.location.href = "produtos.html";
    } catch (error) {
      erroDiv.style.display = "flex";
      erroDiv.textContent = "Email ou senha incorretos. Tente novamente.";
    }
  } else {
    return validacao;
  }
}

loginButton.addEventListener("click", fazerLogin);

const validarCampos = function (email, senha) {
  if (email !== "" && senha !== "") {
    return true;
  } else {
    console.log("AAAA");
    erroDiv.style.display = "flex";
    erroDiv.textContent = "Preencha todos os campos para fazer login.";
    console.log(erroDiv);
    return false;
  }
};
