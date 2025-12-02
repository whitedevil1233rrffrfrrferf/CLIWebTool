import React from "react";
import "./NumberInput.css";
type Props = {
  value: number;
  onChange: (value: number) => void;
};

export default function NumberInput({ value, onChange }: Props) {
  return (
    <input
      type="number"
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
    />
  );
}
