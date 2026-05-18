import React from "react";
import {
  SORT_UNSORTED,
  SORT_ASCENDING,
  SORT_DESCENDING,
  COLUMN_HEADERS,
} from "../../constants/constants";

export default function TableHeaderRow({
  sortConfig,
  onSort,
}) {
  const getSortIndicator = (column) => {
    if (sortConfig.column !== column) return SORT_UNSORTED;
    return sortConfig.order === "asc" ? SORT_ASCENDING : SORT_DESCENDING;
  };

  const columns = ["id", "name", "email", "department", "salary", "joinDate"];

  return (
    <thead>
      <tr>
        {columns.map((col) => (
          <th key={col} onClick={() => onSort(col)}>
            {COLUMN_HEADERS[col]} {getSortIndicator(col)}
          </th>
        ))}
        <th>{COLUMN_HEADERS.actions}</th>
      </tr>
    </thead>
  );
}
