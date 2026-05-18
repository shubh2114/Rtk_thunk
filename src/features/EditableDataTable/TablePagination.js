import React from "react";
import {
  ITEMS_PER_PAGE_OPTIONS,
  PAGINATION_LABELS,
} from "../../constants/constants";

export default function TablePagination({
  currentPage,
  totalPages,
  itemsPerPage,
  filteredDataLength,
  onPageChange,
  onItemsPerPageChange,
}) {
  const startRow = (currentPage - 1) * itemsPerPage + 1;
  const endRow = Math.min(currentPage * itemsPerPage, filteredDataLength);

  return (
    <>
      <div className="pagination-controls">
        <label>
          {PAGINATION_LABELS.itemsPerPage}
          <select
            value={itemsPerPage}
            onChange={(e) => {
              onItemsPerPageChange(Number(e.target.value));
            }}
          >
            {ITEMS_PER_PAGE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <span>
          {PAGINATION_LABELS.showing} {startRow} to {endRow} of{" "}
          {filteredDataLength} {PAGINATION_LABELS.ofRows}
        </span>
      </div>

      <div className="pagination">
        <button
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
          className="btn"
        >
          {PAGINATION_LABELS.first}
        </button>
        <button
          onClick={() => onPageChange(Math.max(currentPage - 1, 1))}
          disabled={currentPage === 1}
          className="btn"
        >
          {PAGINATION_LABELS.previous}
        </button>

        <div className="page-numbers">
          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
            let page = i + 1;
            if (currentPage > 3) page = currentPage - 2 + i;
            if (page > totalPages) return null;
            return (
              <button
                key={page}
                onClick={() => onPageChange(page)}
                className={`btn ${currentPage === page ? "active" : ""}`}
              >
                {page}
              </button>
            );
          })}
        </div>

        <button
          onClick={() => onPageChange(Math.min(currentPage + 1, totalPages))}
          disabled={currentPage === totalPages}
          className="btn"
        >
          {PAGINATION_LABELS.next}
        </button>
        <button
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages}
          className="btn"
        >
          {PAGINATION_LABELS.last}
        </button>

        <span className="page-info">
          {PAGINATION_LABELS.pageInfo} {currentPage} of {totalPages}
        </span>
      </div>
    </>
  );
}
