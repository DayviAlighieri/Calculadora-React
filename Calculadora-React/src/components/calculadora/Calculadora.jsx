import { useState } from "react";
import React from "react";

export default function Calculadora() {
  const [num, setNum] = useState("0");
  const [oldnum, setOldNum] = useState("0");
  const [operador, setOperador] = useState("");

  function ReceberNumero(e) {
    const target = e.target.getAttribute("valor");

    if (num === "0") {
      setNum(target);
    } else {
      setNum(num + target);
    }
  }

  function Resetar(e) {
    setNum("0");
    setOldNum("0");
    setOperador("");
  }

  function operadores(e) {
    const operator = e.target.getAttribute("valor");
    setOperador(operator);
    setOldNum(num);
    setNum("0");
  }

  function Calcular() {
    const resultado = calcularResultado();
    setNum(resultado.toString());
    setOldNum("0");
    setOperador("");
  }

  function calcularResultado() {
    const atual = parseFloat(num);
    const anterior = parseFloat(oldnum);

    switch (operador) {
      case "/":
        return anterior / atual;
      case "*":
        return anterior * atual;
      case "-":
        return anterior - atual;
      case "+":
        return anterior + atual;
      default:
        return atual;
    }
  }

  return (
    <>
      <h1 className="resultado">{num}</h1>
      <button onClick={Resetar}>C</button>

      <button onClick={operadores} valor="/">
        /
      </button>

      <button onClick={operadores} valor="+">
        +
      </button>
      <button onClick={operadores} valor="-">
        -
      </button>
      <button onClick={operadores} valor="*">
        *
      </button>

      <button onClick={ReceberNumero} valor="7">
        7
      </button>
      <button onClick={ReceberNumero} valor="8">
        8
      </button>
      <button onClick={ReceberNumero} valor="9">
        9
      </button>
      <button onClick={ReceberNumero} valor="4">
        4
      </button>
      <button onClick={ReceberNumero} valor="5">
        5
      </button>
      <button onClick={ReceberNumero} valor="6">
        6
      </button>
      <button onClick={ReceberNumero} valor="1">
        1
      </button>
      <button onClick={ReceberNumero} valor="2">
        2
      </button>
      <button onClick={ReceberNumero} valor="3">
        3
      </button>

      <button onClick={ReceberNumero} valor="0">
        0
      </button>
      <button onClick={Calcular}>
        =
      </button>
    </>
  );
}