import { useState } from "react";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
import "./index.css";

let nextId = 1;

export default function App() {
  const [tareas, setTareas] = useState([]);

  function agregarTarea(texto) {
    setTareas([
      ...tareas,
      { id: nextId++, texto, completada: false },
    ]);
  }

  function toggleTarea(id) {
    setTareas(
      tareas.map((t) =>
        t.id === id ? { ...t, completada: !t.completada } : t
      )
    );
  }

  function eliminarTarea(id) {
    setTareas(tareas.filter((t) => t.id !== id));
  }

  const completadas = tareas.filter((t) => t.completada).length;

  return (
    <div className="app">
      <h1>Lista de Tareas</h1>

      <div className="stats">
        <span>Total: <strong>{tareas.length}</strong></span>
        <span>Completadas: <strong>{completadas}</strong></span>
      </div>

      <TaskInput onAgregar={agregarTarea} />
      <TaskList
        tareas={tareas}
        onToggle={toggleTarea}
        onEliminar={eliminarTarea}
      />
    </div>
  );
}