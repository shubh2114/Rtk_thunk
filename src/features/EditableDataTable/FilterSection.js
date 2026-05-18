import React from "react";
import SearchInput from "../../components/SearchInput";
import DropdownSelect from "../../components/DropdownSelect";
import SalaryRangeInput from "../../components/SalaryRangeInput";
import {
  FILTER_SEARCH_NAME_LABEL,
  FILTER_DEPARTMENT_LABEL,
  FILTER_SALARY_RANGE_LABEL,
  SEARCH_PLACEHOLDER,
  DEPARTMENT_OPTIONS,
} from "../../constants/constants";

export default function FilterSection({ filters, setFilters, setCurrentPage }) {
  const handleNameChange = (e) => {
    setFilters((prev) => ({ ...prev, name: e.target.value }));
    setCurrentPage(1);
  };

  const handleDepartmentChange = (e) => {
    setFilters((prev) => ({ ...prev, department: e.target.value }));
    setCurrentPage(1);
  };

  const handleSalaryMinChange = (e) => {
    const value = e.target.value;
    setFilters((prev) => ({ ...prev, salaryMin: value === "" ? "" : Number(value) }));
    setCurrentPage(1);
  };

  const handleSalaryMaxChange = (e) => {
    const value = e.target.value;
    setFilters((prev) => ({ ...prev, salaryMax: value === "" ? "" : Number(value) }));
    setCurrentPage(1);
  };

  return (
    <div className="filters-section">
      <div className="filter-group">
        <label>{FILTER_SEARCH_NAME_LABEL}</label>
        <SearchInput
          value={filters.name}
          placeholder={SEARCH_PLACEHOLDER}
          onChange={handleNameChange}
        />
      </div>

      <div className="filter-group">
        <label>{FILTER_DEPARTMENT_LABEL}</label>
        <DropdownSelect
          value={filters.department}
          options={DEPARTMENT_OPTIONS}
          onChange={handleDepartmentChange}
        />
      </div>

      <div className="filter-group">
        <label>{FILTER_SALARY_RANGE_LABEL}</label>
        <SalaryRangeInput
          minValue={filters.salaryMin}
          maxValue={filters.salaryMax}
          onMinChange={handleSalaryMinChange}
          onMaxChange={handleSalaryMaxChange}
        />
      </div>
    </div>
  );
}
