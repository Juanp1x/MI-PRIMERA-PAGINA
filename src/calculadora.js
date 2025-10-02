import { useState } from "react";

function Calculadora() {
  const [contador, setContador] = useState("");
  const [valorGuardado, setValorGuardado] = useState(null);
  const [operador, setOperador] = useState(null);

  const ImputNumber = (num) => {
    setContador(contador + num);
  };

  const elegirOperador = (op) => {
    setValorGuardado(Number(contador));
    setOperador(op);
    setContador(""); // limpiar
  };

  const borrarTodo = () => {
    setContador("");
    setValorGuardado(null);
    setOperador(null);
  };

  
  const calcular = () => {
    if (valorGuardado !== 0 && operador && contador !== 0) {
      const segundo = Number(contador);
      let resultado = 0;
      if (operador === "+") {
        resultado = valorGuardado + segundo;
      } else if (operador === "-") {
        resultado = valorGuardado - segundo;
      } else if (operador === "*") {
        resultado = valorGuardado * segundo;
      } else if (operador === "/") {
        resultado = valorGuardado / segundo;
      } else if (operador === "^") {
        resultado = valorGuardado ^ segundo;
      }
      setContador(resultado.toString());
      setValorGuardado(null);
      setOperador(null);
    }
  };

  return (
 <div className="calculadora">
      <label id="Display">{contador}</label>

      <div className="botones">
        <button onClick={() => ImputNumber(9)}>9</button>
        <button onClick={() => ImputNumber(8)}>8</button>
        <button onClick={() => ImputNumber(7)}>7</button>

        <button onClick={() => ImputNumber(6)}>6</button>
        <button onClick={() => ImputNumber(5)}>5</button>
        <button onClick={() => ImputNumber(4)}>4</button>

        <button onClick={() => ImputNumber(3)}>3</button>
        <button onClick={() => ImputNumber(2)}>2</button>
        <button onClick={() => ImputNumber(1)}>1</button>

        <button onClick={() => ImputNumber(0)}>0</button>
      </div>

      <div className="operadores">
        <button onClick={() => elegirOperador("*")}>*</button>
        <button onClick={() => elegirOperador("+")}>+</button>
        <button onClick={() => elegirOperador("-")}>-</button>
        <button onClick={() => elegirOperador("/")}>/</button>
      </div>
      <button onClick={borrarTodo} className="clear">
        C
      </button>
      <button onClick={calcular} className="igual">
        =
      </button>
    </div>
  );
}

export default Calculadora;
