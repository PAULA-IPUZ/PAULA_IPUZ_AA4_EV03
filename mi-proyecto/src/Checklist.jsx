import React, { useState } from 'react';
import './Checklist.css';

// Componente funcional para manejar la lista de tareas
function Checklist() {
  const [tareas, setTareas] = useState([]);
  const [nuevaTarea, setNuevaTarea] = useState('');

  // Agrega una nueva tarea a la lista
  const agregarTarea = () => {
    if (nuevaTarea.trim() === '') return;
    const tarea = {
      id: Date.now(),
      texto: nuevaTarea,
      completada: false
    };
    setTareas([...tareas, tarea]);
    setNuevaTarea('');
  };

  // Marca una tarea como completada
  const toggleCompletada = (id) => {
    setTareas(tareas.map(t => t.id === id ? { ...t, completada: !t.completada } : t));
  };

  // Elimina una tarea
  const eliminarTarea = (id) => {
    setTareas(tareas.filter(t => t.id !== id));
  };

  return (
    <div className="checklist-container">
      <input
        type="text"
        placeholder="Escribe una tarea..."
        value={nuevaTarea}
        onChange={(e) => setNuevaTarea(e.target.value)}
      />
      <button onClick={agregarTarea}>Agregar</button>

      <ul>
        {tareas.map(t => (
          <li key={t.id} className={t.completada ? 'completada' : ''}>
            <span onClick={() => toggleCompletada(t.id)}>{t.texto}</span>
            <button onClick={() => eliminarTarea(t.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Checklist;