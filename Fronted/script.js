const API = 'http://localhost:3000/api/tasks';
const tasksContainer = document.getElementById('tasksContainer');
const taskForm = document.getElementById('taskForm');

// Cargar tareas
async function cargarTareas() {
  const res = await fetch(API);
  const tareas = await res.json();
  tasksContainer.innerHTML = '';

  tareas.forEach(t => {
    const div = document.createElement('div');
    div.className = 'task-card';
    div.innerHTML = `
      <p><strong>${t.titulo}</strong> - ${t.tecnologia}</p>
      <button onclick="borrarTarea('${t._id}')">Borrar</button>
    `;
    tasksContainer.appendChild(div);
  });
}

// Guardar tarea
taskForm.addEventListener('submit', async (e) => {
  e.preventDefault(); // ❌ Esto evita que el form recargue la página

  const titulo = document.getElementById('titulo').value;
  const tecnologia = document.getElementById('tecnologia').value;

  if (!titulo) return alert('Escribe un título');

  const res = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ titulo, tecnologia })
  });

  if (res.ok) {
    taskForm.reset(); // limpia el form
    cargarTareas();   // recarga la lista
  } else {
    alert('Error al guardar la tarea');
  }
});

// Borrar tarea
async function borrarTarea(id) {
  await fetch(`${API}/${id}`, { method: 'DELETE' });
  cargarTareas();
}

// Cargar tareas al inicio
cargarTareas();
