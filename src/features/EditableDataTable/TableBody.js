import React from "react";
import {
  EDIT_LABEL,
  SAVE_LABEL,
  CANCEL_LABEL,
  EDIT_TITLE,
  SAVE_TITLE,
  CANCEL_TITLE,
  DEPARTMENT_VALUES,
} from "../../constants/constants";

export default function TableBody({
  paginatedData,
  editingId,
  editValues,
  handleEditStart,
  handleFieldChange,
  handleSave,
  handleCancel,
}) {
  return (
    <tbody>
      {paginatedData.map((row) => {
        const isEditing = editingId === row.id;
        const displayRow = isEditing ? editValues : row;

        return (
          <tr key={row.id} className={isEditing ? "editing-row" : ""}>
            <td>{row.id}</td>
            <td>
              {isEditing ? (
                <input
                  type="text"
                  value={displayRow.name}
                  onChange={(e) => handleFieldChange("name", e.target.value)}
                />
              ) : (
                displayRow.name
              )}
            </td>
            <td>
              {isEditing ? (
                <input
                  type="email"
                  value={displayRow.email}
                  onChange={(e) => handleFieldChange("email", e.target.value)}
                />
              ) : (
                displayRow.email
              )}
            </td>
            <td>
              {isEditing ? (
                <select
                  value={displayRow.department}
                  onChange={(e) =>
                    handleFieldChange("department", e.target.value)
                  }
                >
                  {DEPARTMENT_VALUES.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              ) : (
                displayRow.department
              )}
            </td>
            <td>
              {isEditing ? (
                <input
                  type="number"
                  value={displayRow.salary}
                  onChange={(e) =>
                    handleFieldChange("salary", Number(e.target.value))
                  }
                />
              ) : (
                `$${displayRow.salary.toLocaleString()}`
              )}
            </td>
            <td>{displayRow.joinDate}</td>
            <td className="actions-cell">
              {isEditing ? (
                <>
                  <button
                    onClick={handleSave}
                    className="btn btn-save"
                    title={SAVE_TITLE}
                  >
                    {SAVE_LABEL}
                  </button>
                  <button
                    onClick={handleCancel}
                    className="btn btn-cancel"
                    title={CANCEL_TITLE}
                  >
                    {CANCEL_LABEL}
                  </button>
                </>
              ) : (
                <button
                  onClick={() => handleEditStart(row)}
                  className="btn btn-edit"
                  title={EDIT_TITLE}
                >
                  {EDIT_LABEL}
                </button>
              )}
            </td>
          </tr>
        );
      })}
    </tbody>
  );
}
