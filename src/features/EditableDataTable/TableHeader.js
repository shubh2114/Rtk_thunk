import React from "react";
import {
  TABLE_HEADER_TITLE,
  EXPORT_CSV_LABEL,
  CLEAR_FILTERS_LABEL,
} from "../../constants/constants";

export default function TableHeader({ onExportCSV, onClearFilters }) {
  return (
    <div className="table-header">
      <h1>{TABLE_HEADER_TITLE}</h1>
      <div className="header-actions">
        <button onClick={onExportCSV} className="btn btn-export">
          {EXPORT_CSV_LABEL}
        </button>
        <button onClick={onClearFilters} className="btn btn-clear">
          {CLEAR_FILTERS_LABEL}
        </button>
      </div>
    </div>
  );
}
