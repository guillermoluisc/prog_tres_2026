import { useState } from "react";

export function useInput(valorInicial = "") {
  const [value, setValue] = useState(valorInicial);

  const onChange = (e) => {
    setValue(e.target.value);
  };

  return { value, onChange };
}