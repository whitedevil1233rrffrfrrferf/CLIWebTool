import { useState } from "react";

import "./global.css";
import CommandBuilder from "./components/CommandBuilder";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <CommandBuilder />
      </div>
    </>
  );
}

export default App;
