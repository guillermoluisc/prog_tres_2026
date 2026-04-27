import { useState } from "react";

export default function TaskInput({ onAgregar }) {
  const [valor, setValor] = useState("");

  function handleAgregar() {
    if (valor.trim() === "") return;
    onAgregar(valor.trim());
    setValor("");
  }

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