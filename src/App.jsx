import { useState, useEffect } from "react";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
import "./index.css";

let nextId = 1;

const STORAGE_KEY = "mis-tareas";

export default function App() {
  // ─── Estado principal ──────────────────────────────────
const [tareas, setTareas] = useState(() => {
  const guardadas = localStorage.getItem(STORAGE_KEY);
  if (guardadas) {
    const parsed = JSON.parse(guardadas);
    if (parsed.length > 0) nextId = Math.max(...parsed.map((t) => t.id)) + 1;
    return parsed;
  }
  return [];
});

  // ─── useEffect 1: Guardar tareas cuando cambian ────────
  // Se ejecuta cada vez que el array `tareas` cambia.
  // [tareas] como dependencia significa: "ejecutar cuando tareas cambie".
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tareas));
  }, [tareas]);

  // ─── useEffect 2: Actualizar el título de la pestaña ──
  // También reacciona al cambio de tareas,
  // pero tiene un propósito completamente distinto: el título del navegador.
  useEffect(() => {
    const pendientes = tareas.filter((t) => !t.completada).length;
    if (pendientes === 0) {
      document.title = "✅ Todo listo!";
    } else {
      document.title = `(${pendientes}) Tareas pendientes`;
    }
  }, [tareas]);

  // ─── Funciones de lógica ──────────────────────────────
  function agregarTarea(texto) {
    setTareas([...tareas, { id: nextId++, texto, completada: false }]);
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