// constants.js

// Options for items per page dropdown
export const ITEMS_PER_PAGE_OPTIONS = [25, 50, 100, 200];

// Labels for pagination controls
export const PAGINATION_LABELS = {
  itemsPerPage: "Items per page:",
  showing: "Showing",
  ofRows: "rows",
  first: "« First",
  previous: "‹ Previous",
  next: "Next ›",
  last: "Last »",
  pageInfo: "Page",
};

// Table Headers and Titles
export const TABLE_HEADER_TITLE = "Editable Data Table (10,000+ Rows)";

// Button Labels
export const EXPORT_CSV_LABEL = "📥 Export CSV";
export const CLEAR_FILTERS_LABEL = "🔄 Clear Filters";
export const EDIT_LABEL = "✎ Edit";
export const SAVE_LABEL = "✓ Save";
export const CANCEL_LABEL = "✕ Cancel";

// Filter Labels
export const FILTER_SEARCH_NAME_LABEL = "Search Name";
export const FILTER_DEPARTMENT_LABEL = "Department";
export const FILTER_SALARY_RANGE_LABEL = "Salary Range";

// Placeholders
export const SEARCH_PLACEHOLDER = "Search by name...";
export const MIN_SALARY_PLACEHOLDER = "Min";
export const MAX_SALARY_PLACEHOLDER = "Max";

// Department Options
export const DEPARTMENT_OPTIONS = [
  { value: "all", label: "All Departments" },
  { value: "Sales", label: "Sales" },
  { value: "Engineering", label: "Engineering" },
  { value: "HR", label: "HR" },
  { value: "Marketing", label: "Marketing" },
  { value: "Finance", label: "Finance" },
  { value: "Operations", label: "Operations" },
];

// Department values for select dropdown
export const DEPARTMENT_VALUES = [
  "Sales",
  "Engineering",
  "HR",
  "Marketing",
  "Finance",
  "Operations",
];

// Pagination Options
export const PAGINATION_OPTIONS = [25, 50, 100, 200];
export const DEFAULT_ITEMS_PER_PAGE = 50;

// Pagination Labels
export const ITEMS_PER_PAGE_LABEL = "Items per page:";
export const SHOWING_LABEL = "Showing";
export const TO_LABEL = "to";
export const OF_LABEL = "of";
export const ROWS_LABEL = "rows";

// Pagination Button Labels
export const PAGINATION_FIRST_LABEL = "« First";
export const PAGINATION_PREVIOUS_LABEL = "‹ Previous";
export const PAGINATION_NEXT_LABEL = "Next ›";
export const PAGINATION_LAST_LABEL = "Last »";
export const PAGINATION_PAGE_LABEL = "Page";

// Column Headers
export const COLUMN_HEADERS = {
  id: "ID",
  name: "Name",
  email: "Email",
  department: "Department",
  salary: "Salary",
  joinDate: "Join Date",
  actions: "Actions",
};

// Sort Indicators
export const SORT_UNSORTED = " ↕️";
export const SORT_ASCENDING = " ↑";
export const SORT_DESCENDING = " ↓";

// Default Filter Values
export const DEFAULT_FILTERS = {
  name: "",
  department: "all",
  salaryMin: 0,
  salaryMax: 200000,
};

// Titles and Tooltips
export const EDIT_TITLE = "Edit row";
export const SAVE_TITLE = "Save changes";
export const CANCEL_TITLE = "Cancel editing";
