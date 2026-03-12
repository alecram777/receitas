const form = document.getElementById("recipeForm");
const mensagem = document.getElementById("mensagem");
const lista = document.getElementById("listaReceitas");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const receita = document.getElementById("receita").value.trim();
  const ingredientes = document.getElementById("ingredientes").value.trim();
  const preparo = document.getElementById("modoPreparo").value.trim();

  if (nome === "" || receita === "" || ingredientes === "" || preparo === "") {
    mensagem.textContent = "Preencha todos os campos.";
    mensagem.className = "erro";
    return;
  }

  mensagem.textContent = "Receita publicada com sucesso!";
  mensagem.className = "sucesso";

  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <h3>${receita}</h3>
    <p><strong>Autor:</strong> ${nome}</p>
    <p><strong>Ingredientes:</strong> ${ingredientes}</p>
    <p><strong>Modo de preparo:</strong> ${preparo}</p>
  `;

  lista.prepend(card);

  form.reset();
});