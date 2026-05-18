// Generate mock data
export const generateMockData = (count = 10000) => {
  const firstNames = [
    "John",
    "Jane",
    "Bob",
    "Alice",
    "Charlie",
    "Diana",
    "Eve",
    "Frank",
  ];
  const lastNames = [
    "Smith",
    "Johnson",
    "Williams",
    "Brown",
    "Jones",
    "Garcia",
    "Miller",
    "Davis",
  ];
  const departments = [
    "Sales",
    "Engineering",
    "HR",
    "Marketing",
    "Finance",
    "Operations",
  ];

  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    name: `${firstNames[i % firstNames.length]} ${lastNames[i % lastNames.length]}`,
    email: `user${i + 1}@example.com`,
    department: departments[i % departments.length],
    salary: Math.floor(Math.random() * 100000) + 30000,
    joinDate: new Date(
      2020 + Math.floor(i / 5000),
      Math.floor(Math.random() * 12),
      Math.floor(Math.random() * 28) + 1,
    )
      .toISOString()
      .split("T")[0],
  }));
};

// Export table data to CSV
export const handleExportCSV = (filteredData) => {
  const headers = [
    "ID",
    "Name",
    "Email",
    "Department",
    "Salary",
    "Join Date",
  ];
  const rows = filteredData.map((row) => [
    row.id,
    row.name,
    row.email,
    row.department,
    row.salary,
    row.joinDate,
  ]);

  const csvContent = [
    headers.join(","),
    ...rows.map((row) => row.map((cell) => `"${cell}"`).join(",")),
  ].join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `table_export_${new Date().toISOString().split("T")[0]}.csv`;
  link.click();
};
