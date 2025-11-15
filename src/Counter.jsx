import { useState } from "react";
import "./App.css";

export default function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div className="counter-container">
      <h1>Counter App</h1>
      <div className="counter-display">{count}</div>
      <div className="button-row">
        <button className="btn increment" onClick={increment}>+</button>
        <button className="btn decrement" onClick={decrement}>-</button>
        <button className="btn reset" onClick={reset}>Reset</button>
      </div>
    </div>
  );
}
