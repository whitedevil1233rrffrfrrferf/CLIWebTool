import { useState } from "react";
import FormField from "./FormField";
import NumberInput from "./NumberInput";
import "./commandBuilder.css";
import GeneratedCommands from "./GeneratedCommands";

export default function CommandBuilder() {
  const [config, setConfig] = useState("config.yaml");
  const [testplanId, setTestplanId] = useState(2);
  const [testcaseId, setTestcaseId] = useState(1);
  const [metricId, setMetricId] = useState(1);
  const [maxTests, setMaxTests] = useState(10);
  const [runName, setRunName] = useState("my-run");
  const [verbosity, setVerbosity] = useState(1);

  const command = `python3 main.py -p ${testplanId} -t ${testcaseId} -m ${metricId} -n ${maxTests} -r ${runName} -v ${verbosity}`;

  return (
    <div className="command-builder">
      <div className="command-header">
        <h2>Command Builder</h2>
        <p>Configure CLI flags using the form below</p>
      </div>

      <div className="command-grid">
        <FormField label="Testplan ID" description="Specify test plan ID">
          <NumberInput value={testplanId} onChange={setTestplanId} />
        </FormField>
        <FormField label="Testcase ID" description="Specify test case ID">
          <NumberInput value={testcaseId} onChange={setTestcaseId} />
        </FormField>
        <FormField label="metricId" description="Specify metric ID">
          <NumberInput value={metricId} onChange={setMetricId} />
        </FormField>
        <FormField
          label="max TestCases"
          description="Specify Maximum number of test cases"
        >
          <NumberInput value={maxTests} onChange={setMaxTests} />
        </FormField>
        <FormField label="Verbosity" description="Specify Verbosity level">
          <NumberInput value={verbosity} onChange={setVerbosity} />
        </FormField>
      </div>
      <GeneratedCommands command={command} />
    </div>
  );
}
