import React from "react";
import "./FormField.css";
type Props = {
  label: string;
  description?: string;
  children: React.ReactNode;
};

export default function FormField({ label, description, children }: Props) {
  return (
    <div className="form-field">
      <label className="label">{label}</label>
      <div>{children}</div>
      {description && <p className="form-description">{description}</p>}
    </div>
  );
}
