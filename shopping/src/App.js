import "./App.css";
import { useState } from "react";

function App() {
  const [value, setValue] = useState(0);

  const handleChange = () => {
    setValue(value + 120);
  };
  return (
    <div className="App">
      <h2>{value}</h2>
      <button onClick={handleChange}>Click me!</button>
    </div>
  );
}

export default App;
