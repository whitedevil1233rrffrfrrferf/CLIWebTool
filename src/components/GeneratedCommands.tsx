import React from "react";
import "./generatedCommand.css";
type Props = {
  command: string;
};
function GeneratedCommands({ command }: Props) {
  return (
    <div className="generated-box">
      <h3>Generated Command</h3>
      <p className="sub">Your CLI command preview</p>
      <div className="terminal">
        <span className="dollar">$</span> {command}
      </div>
    </div>
  );
}

export default GeneratedCommands;
