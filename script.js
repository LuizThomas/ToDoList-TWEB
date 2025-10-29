const input = document.getElementById("tarefaInput");
const addBtn = document.getElementById("adicionarBtn");
const lista = document.getElementById("listaTarefas");
const totalCount = document.getElementById("totalCount");
const concluidasCount = document.getElementById("concluidasCount");

let tarefas = [];

function atualizarContadores() {
  totalCount.textContent = tarefas.length;
  concluidasCount.textContent = tarefas.filter(t => t.concluida).length;
}

function renderizarTarefas() {
  lista.innerHTML = "";

  if (tarefas.length === 0) {
    lista.innerHTML = '<p class="sem-tarefas">😕 Nenhum registro encontrado!</p>';
    atualizarContadores();
    return;
  }

  tarefas.forEach((tarefa, index) => {
    const item = document.createElement("div");
    item.classList.add("tarefa-item");
    if (tarefa.concluida) item.classList.add("concluida");

    item.innerHTML = `
      <span>${tarefa.nome}</span>
      <div>
        <button onclick="toggleTarefa(${index})">✔</button>
        <button onclick="removerTarefa(${index})">🗑️</button>
      </div>
    `;

    lista.appendChild(item);
  });

  atualizarContadores();
}

function adicionarTarefa() {
  const nome = input.value.trim();
  if (nome === "") return alert("Digite o nome da tarefa!");

  tarefas.push({ nome, concluida: false });
  input.value = "";
  renderizarTarefas();
}

function removerTarefa(index) {
  tarefas.splice(index, 1);
  renderizarTarefas();
}

function toggleTarefa(index) {
  tarefas[index].concluida = !tarefas[index].concluida;
  renderizarTarefas();
}

addBtn.addEventListener("click", adicionarTarefa);
input.addEventListener("keypress", e => {
  if (e.key === "Enter") adicionarTarefa();
});

renderizarTarefas();

