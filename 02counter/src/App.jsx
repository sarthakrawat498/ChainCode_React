import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  let [counter, setCounter] = useState(0);
  const addValue = () => {
    counter++;
    setCounter(counter);
    console.log(counter);
  };
  const decreaseValue = () => {
    if (counter > 0) {
      counter--;
      setCounter(counter);
    } else {
      counter = 0;
      setCounter(counter);
    }
    console.log(counter);
  };
  return (
    <>
      <h1>chai aur react</h1>
      <h2>Counter value : {counter}</h2>
      <button onClick={addValue}>ADD value</button>
      <br />
      <button onClick={decreaseValue}>Decrease value</button>
    </>
  );
}

export default App;
