import { useState } from "react";
import reactLogo from "./assets/react.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <input name="input" type="text" />
      <button>Search</button>
    </>
  );
}

export default App;
