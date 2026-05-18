import React from "react";

export default function SalaryRangeInput({
  minValue,
  maxValue,
  onMinChange,
  onMaxChange,
}) {
  const formatValue = (value) => (value === "" ? " " : value);

  return (
    <div className="salary-inputs">
      <input
        type="number"
        placeholder="Min"
        value={formatValue(minValue)}
        onChange={onMinChange}
      />
      <span>-</span>
      <input
        type="number"
        placeholder="Max"
        value={formatValue(maxValue)}
        onChange={onMaxChange}
      />
    </div>
  );
}
