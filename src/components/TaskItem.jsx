export default function TaskItem({ id, texto, completada, onToggle, onEliminar }) {
  return (
    <li className={`task-item ${completada ? "completada" : ""}`}>
      <span className="task-texto">{texto}</span>
      <div className="task-acciones">
        <button onClick={() => onToggle(id)}>
          {completada ? "Deshacer" : "Completar"}
        </button>
        <button className="btn-eliminar" onClick={() => onEliminar(id)}>
          Eliminar
        </button>
      </div>
    </li>
  );
}