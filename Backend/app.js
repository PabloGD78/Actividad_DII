require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// ----- Esquema Mongoose -----
const taskSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  tecnologia: { type: String, enum: ['Javascript', 'Node.js', 'HTML/CSS', 'MongoDB'] },
  estado: { type: Boolean, default: false },
  fecha: { type: Date, default: Date.now }
});
const Task = mongoose.model('Task', taskSchema);

// ----- Conexión MongoDB -----
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB conectado'))
  .catch(err => console.error('❌ Error MongoDB:', err));

// ----- Rutas API -----

// GET todas las tareas
app.get('/api/tasks', async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

// POST crear tarea
app.post('/api/tasks', async (req, res) => {
  try {
    const task = new Task(req.body);
    await task.save();
    res.status(201).json(task);
  } catch (err) {
    console.error('Error guardando tarea:', err.message);
    res.status(400).json({ error: err.message });
  }
});

// DELETE eliminar tarea
app.delete('/api/tasks/:id', async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: 'Tarea eliminada' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Ruta de prueba
app.get('/', (req, res) => res.send('Servidor funcionando'));

// ----- Servidor -----
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Servidor en http://localhost:${PORT}`));
