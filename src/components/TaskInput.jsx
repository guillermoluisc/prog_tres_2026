import { useState } from "react";

export default function TaskInput({ onAgregar }) {
  const [valor, setValor] = useState("");

  function handleAgregar() {
    if (valor.trim() === "") return;
    onAgregar(valor.trim());
    setValor("");
  }

  //para agregar tareas con la tecla Enter, se agrega un evento onKeyDown al input que llama a la función handleKeyDown, la cual verifica si la tecla presionada es "Enter" y en ese caso llama a handleAgregar para agregar la tarea.
  function handleKeyDown(e) {
    if (e.key === "Enter") handleAgregar();
  }

  return (
    <div className="task-input">
      <input
        type="text"
        placeholder="Nueva tarea..."
        value={valor}
        onChange={(e) => setValor(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button onClick={handleAgregar}>Agregar</button>
    </div>
  );
}