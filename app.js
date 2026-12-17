// ===== Referencias al HTML =====
const form = document.getElementById("form-tarea");
const input = document.getElementById("input-tarea");
const lista = document.getElementById("lista-tareas");
const contador = document.getElementById("contador");

// ===== Estado: tareas guardadas en el navegador =====
let tareas = JSON.parse(localStorage.getItem("tareas")) || [];

function guardar() {
  localStorage.setItem("tareas", JSON.stringify(tareas));
}

// ===== Dibujar la lista en pantalla =====
function render() {
  lista.innerHTML = "";

  tareas.forEach((tarea, indice) => {
    const li = document.createElement("li");
    li.className = "tarea" + (tarea.hecha ? " completada" : "");

    const texto = document.createElement("span");
    texto.textContent = tarea.texto;
    texto.addEventListener("click", () => alternar(indice));

    const borrar = document.createElement("button");
    borrar.textContent = "✕";
    borrar.title = "Eliminar tarea";
    borrar.addEventListener("click", () => eliminar(indice));

    li.append(texto, borrar);
    lista.appendChild(li);
  });

  const pendientes = tareas.filter((t) => !t.hecha).length;
  contador.textContent = `${pendientes} tarea${pendientes === 1 ? "" : "s"} pendiente${pendientes === 1 ? "" : "s"}`;
}

// ===== Acciones =====
function agregar(texto) {
  tareas.push({ texto, hecha: false });
  guardar();
  render();
}

function alternar(indice) {
  tareas[indice].hecha = !tareas[indice].hecha;
  guardar();
  render();
}

function eliminar(indice) {
  tareas.splice(indice, 1);
  guardar();
  render();
}

// ===== Eventos =====
form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const texto = input.value.trim();
  if (texto === "") return;
  agregar(texto);
  input.value = "";
  input.focus();
});

render();


// ===== Modo oscuro =====
const btnTema = document.getElementById("btn-tema");

function aplicarTema(oscuro) {
  document.body.classList.toggle("oscuro", oscuro);
  btnTema.textContent = oscuro ? "☀️" : "🌙";
  localStorage.setItem("tema", oscuro ? "oscuro" : "claro");
}

btnTema.addEventListener("click", () => {
  aplicarTema(!document.body.classList.contains("oscuro"));
});

aplicarTema(localStorage.getItem("tema") === "oscuro");
