import { useState } from "react";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
import "./index.css";

//variable usada solamente para generar ids únicos para cada tarea es necesario en un useState para que se mantenga el valor entre renderizados, pero no es necesario usar un useState porque no afecta la UI directamente, solo se usa para asignar un id único a cada tarea nueva que se agrega a la lista.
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

      {/* aqui tengo ambos elementos que se muestran en el card */}
      <TaskInput onAgregar={agregarTarea} /> {/* agrega la nueva tarea al listado */}
      <TaskList
        tareas={tareas} //lista de tareas
        onToggle={toggleTarea} //cambia de estado
        onEliminar={eliminarTarea} //eliminar la tarea
      />
    </div>
  );
}