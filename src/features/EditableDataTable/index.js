import React, { useState, useMemo, useCallback } from "react";
import "../../components/EditableDataTable.css";
import TableHeader from "./TableHeader";
import FilterSection from "./FilterSection";
import TablePagination from "./TablePagination";
import TableBody from "./TableBody";
import TableHeaderRow from "./TableHeaderRow";
import { generateMockData, handleExportCSV } from "../../utils/utils";
import {
  DEFAULT_FILTERS,
  DEFAULT_ITEMS_PER_PAGE,
} from "../../constants/constants";

export default function EditableDataTable() {
  const [data, setData] = useState(generateMockData(10000));
  const [editingId, setEditingId] = useState(null);
  const [editValues, setEditValues] = useState({});
  const [sortConfig, setSortConfig] = useState({ column: null, order: "asc" });
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(DEFAULT_ITEMS_PER_PAGE);

  // Apply filters and sorting
  const filteredData = useMemo(() => {
    let result = [...data];

    // Apply filters
    if (filters.name) {
      result = result.filter((row) =>
        row.name.toLowerCase().includes(filters.name.toLowerCase()),
      );
    }
    if (filters.department !== "all") {
      result = result.filter((row) => row.department === filters.department);
    }
    result = result.filter(
      (row) =>
        row.salary >= filters.salaryMin && row.salary <= filters.salaryMax,
    );

    // Apply sorting
    if (sortConfig.column) {
      result.sort((a, b) => {
        const aVal = a[sortConfig.column];
        const bVal = b[sortConfig.column];
        if (typeof aVal === "number") {
          return sortConfig.order === "asc" ? aVal - bVal : bVal - aVal;
        }
        if (typeof aVal === "string") {
          return sortConfig.order === "asc"
            ? aVal.localeCompare(bVal)
            : bVal.localeCompare(aVal);
        }
        return 0;
      });
    }

    return result;
  }, [data, filters, sortConfig]);

  // Pagination
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredData.slice(start, start + itemsPerPage);
  }, [filteredData, currentPage, itemsPerPage]);

  // Start editing
  const handleEditStart = useCallback((row) => {
    setEditingId(row.id);
    setEditValues(row);
  }, []);

  // Update field
  const handleFieldChange = (field, value) => {
    const updatedValues = { ...editValues, [field]: value };
    setEditValues(updatedValues);
  };

  // Save row
  const handleSave = () => {
    setData((prev) =>
      prev.map((row) => (row.id === editingId ? editValues : row)),
    );
    setEditingId(null);
    setEditValues({});
  };

  // Cancel editing
  const handleCancel = () => {
    setEditingId(null);
    setEditValues({});
  };

  // Handle sort
  const handleSort = (column) => {
    setSortConfig((prev) => ({
      column,
      order: prev.column === column && prev.order === "asc" ? "desc" : "asc",
    }));
  };

  // Clear filters
  const handleClearFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setSortConfig({ column: null, order: "asc" });
    setCurrentPage(1);
  };

  // Export to CSV
  const exportCSV = () => {
    handleExportCSV(filteredData);
  };

  return (
    <div className="editable-table-container">
      <TableHeader
        onExportCSV={exportCSV}
        onClearFilters={handleClearFilters}
      />

      <FilterSection
        filters={filters}
        setFilters={setFilters}
        setCurrentPage={setCurrentPage}
      />

      <div className="table-wrapper">
        <table className="editable-table">
          <TableHeaderRow sortConfig={sortConfig} onSort={handleSort} />
          <TableBody
            paginatedData={paginatedData}
            editingId={editingId}
            editValues={editValues}
            handleEditStart={handleEditStart}
            handleFieldChange={handleFieldChange}
            handleSave={handleSave}
            handleCancel={handleCancel}
          />
        </table>
      </div>

      <TablePagination
        currentPage={currentPage}
        totalPages={totalPages}
        itemsPerPage={itemsPerPage}
        filteredDataLength={filteredData.length}
        onPageChange={setCurrentPage}
        onItemsPerPageChange={(newItemsPerPage) => {
          setItemsPerPage(newItemsPerPage);
          setCurrentPage(1);
        }}
      />
    </div>
  );
}
