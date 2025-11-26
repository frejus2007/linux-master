import { useState, useEffect } from "react";

export default function CalculatorWindow() {
  const [display, setDisplay] = useState("0");
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);

  const calculate = (firstValue: number, secondValue: number, operation: string): number => {
    switch (operation) {
      case "+":
        return firstValue + secondValue;
      case "-":
        return firstValue - secondValue;
      case "×":
        return firstValue * secondValue;
      case "÷":
        return secondValue !== 0 ? firstValue / secondValue : 0;
      case "=":
        return secondValue;
      default:
        return secondValue;
    }
  };

  const inputNumber = (num: string) => {
    if (waitingForNewValue) {
      setDisplay(num);
      setWaitingForNewValue(false);
    } else {
      setDisplay(display === "0" ? num : display + num);
    }
  };

  const inputDecimal = () => {
    if (waitingForNewValue) {
      setDisplay("0.");
      setWaitingForNewValue(false);
    } else if (display.indexOf(".") === -1) {
      setDisplay(display + ".");
    }
  };

  const clear = () => {
    setDisplay("0");
    setPreviousValue(null);
    setOperation(null);
    setWaitingForNewValue(false);
  };

  const performOperation = (nextOperation: string) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = calculate(currentValue, inputValue, operation);

      setDisplay(String(newValue));
      setPreviousValue(newValue);
    }

    setWaitingForNewValue(true);
    setOperation(nextOperation);
  };

  const handleEquals = () => {
    const inputValue = parseFloat(display);

    if (previousValue !== null && operation) {
      const newValue = calculate(previousValue, inputValue, operation);
      setDisplay(String(newValue));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForNewValue(true);
    }
  };

  const handlePercent = () => {
    const value = parseFloat(display);
    setDisplay(String(value / 100));
  };

  // Support du clavier
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ne pas intercepter si on est dans un input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      if (e.key >= "0" && e.key <= "9") {
        if (waitingForNewValue) {
          setDisplay(e.key);
          setWaitingForNewValue(false);
        } else {
          setDisplay((prev) => prev === "0" ? e.key : prev + e.key);
        }
      } else if (e.key === ".") {
        if (waitingForNewValue) {
          setDisplay("0.");
          setWaitingForNewValue(false);
        } else {
          setDisplay((prev) => prev.indexOf(".") === -1 ? prev + "." : prev);
        }
      } else if (e.key === "+") {
        const inputValue = parseFloat(display);
        if (previousValue === null) {
          setPreviousValue(inputValue);
        } else if (operation) {
          const currentValue = previousValue || 0;
          const newValue = calculate(currentValue, inputValue, operation);
          setDisplay(String(newValue));
          setPreviousValue(newValue);
        }
        setWaitingForNewValue(true);
        setOperation("+");
      } else if (e.key === "-") {
        const inputValue = parseFloat(display);
        if (previousValue === null) {
          setPreviousValue(inputValue);
        } else if (operation) {
          const currentValue = previousValue || 0;
          const newValue = calculate(currentValue, inputValue, operation);
          setDisplay(String(newValue));
          setPreviousValue(newValue);
        }
        setWaitingForNewValue(true);
        setOperation("-");
      } else if (e.key === "*") {
        const inputValue = parseFloat(display);
        if (previousValue === null) {
          setPreviousValue(inputValue);
        } else if (operation) {
          const currentValue = previousValue || 0;
          const newValue = calculate(currentValue, inputValue, operation);
          setDisplay(String(newValue));
          setPreviousValue(newValue);
        }
        setWaitingForNewValue(true);
        setOperation("×");
      } else if (e.key === "/") {
        e.preventDefault();
        const inputValue = parseFloat(display);
        if (previousValue === null) {
          setPreviousValue(inputValue);
        } else if (operation) {
          const currentValue = previousValue || 0;
          const newValue = calculate(currentValue, inputValue, operation);
          setDisplay(String(newValue));
          setPreviousValue(newValue);
        }
        setWaitingForNewValue(true);
        setOperation("÷");
      } else if (e.key === "Enter" || e.key === "=") {
        e.preventDefault();
        const inputValue = parseFloat(display);
        if (previousValue !== null && operation) {
          const newValue = calculate(previousValue, inputValue, operation);
          setDisplay(String(newValue));
          setPreviousValue(null);
          setOperation(null);
          setWaitingForNewValue(true);
        }
      } else if (e.key === "Escape" || (e.key === "c" && (e.ctrlKey || e.metaKey))) {
        e.preventDefault();
        setDisplay("0");
        setPreviousValue(null);
        setOperation(null);
        setWaitingForNewValue(false);
      } else if (e.key === "%") {
        const value = parseFloat(display);
        setDisplay(String(value / 100));
      } else if (e.key === "Backspace") {
        e.preventDefault();
        setDisplay((prev) => prev.length > 1 ? prev.slice(0, -1) : "0");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [display, previousValue, operation, waitingForNewValue]);

  const handleToggleSign = () => {
    const value = parseFloat(display);
    setDisplay(String(-value));
  };

  return (
    <div className="calculator-window">
      <div className="window-help-banner">
        <p>
          💡 <strong>Calculatrice:</strong> Utilisez le clavier pour entrer les nombres et opérations. 
          Raccourcis: <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>, <code>=</code>, <code>Esc</code> pour effacer.
        </p>
      </div>
      <div className="calculator-display">
        <div className="calculator-screen">{display}</div>
      </div>
      <div className="calculator-keypad">
        <button onClick={clear} className="calc-btn calc-clear">
          AC
        </button>
        <button onClick={handleToggleSign} className="calc-btn calc-operator">
          +/-
        </button>
        <button onClick={handlePercent} className="calc-btn calc-operator">
          %
        </button>
        <button onClick={() => performOperation("÷")} className="calc-btn calc-operator">
          ÷
        </button>

        <button onClick={() => inputNumber("7")} className="calc-btn calc-number">
          7
        </button>
        <button onClick={() => inputNumber("8")} className="calc-btn calc-number">
          8
        </button>
        <button onClick={() => inputNumber("9")} className="calc-btn calc-number">
          9
        </button>
        <button onClick={() => performOperation("×")} className="calc-btn calc-operator">
          ×
        </button>

        <button onClick={() => inputNumber("4")} className="calc-btn calc-number">
          4
        </button>
        <button onClick={() => inputNumber("5")} className="calc-btn calc-number">
          5
        </button>
        <button onClick={() => inputNumber("6")} className="calc-btn calc-number">
          6
        </button>
        <button onClick={() => performOperation("-")} className="calc-btn calc-operator">
          -
        </button>

        <button onClick={() => inputNumber("1")} className="calc-btn calc-number">
          1
        </button>
        <button onClick={() => inputNumber("2")} className="calc-btn calc-number">
          2
        </button>
        <button onClick={() => inputNumber("3")} className="calc-btn calc-number">
          3
        </button>
        <button onClick={() => performOperation("+")} className="calc-btn calc-operator">
          +
        </button>

        <button onClick={() => inputNumber("0")} className="calc-btn calc-number calc-zero">
          0
        </button>
        <button onClick={inputDecimal} className="calc-btn calc-number">
          .
        </button>
        <button onClick={handleEquals} className="calc-btn calc-equals">
          =
        </button>
      </div>
    </div>
  );
}
