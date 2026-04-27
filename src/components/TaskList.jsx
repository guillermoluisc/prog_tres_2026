import TaskItem from "./TaskItem";

export default function TaskList({ tareas, onToggle, onEliminar }) {
  if (tareas.length === 0) {
    return <p className="empty">No hay tareas aún. ¡Agregá una!</p>;
  }

  return (
    <ul className="task-list">
      {tareas.map((tarea) => (
        <TaskItem
          key={tarea.id}
          id={tarea.id}
          texto={tarea.texto}
          completada={tarea.completada}
          onToggle={onToggle}
          onEliminar={onEliminar}
        />
      ))}
    </ul>
  );
}