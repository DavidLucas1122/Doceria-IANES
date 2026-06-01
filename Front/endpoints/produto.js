const API_URL = "http://localhost:8080/v1/doceria/produto";

export async function listarProdutos() {
  const response = await fetch(API_URL);

  return await response.json();
}

export async function criarProduto(dados) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(dados),
  });

  return await response.json();
}
