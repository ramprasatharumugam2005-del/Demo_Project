import DataTable from "../components/DataTable";

function DashboardPage({ employees, onNavigateToEmployees }) {
  const totalEmployees = employees.length;
  const activeCount = employees.filter((emp) => emp.status === "Active").length;
  const avgSalary =
    totalEmployees > 0
      ? Math.round(
          employees.reduce((sum, emp) => sum + Number(emp.salary), 0) / totalEmployees
        )
      : 0;

  const summaryColumns = [
    { key: "id", label: "ID" },
    { key: "name", label: "Name" },
    { key: "department", label: "Department" },
    { key: "status", label: "Status" },
  ];

  return (
    <div>
      <h2>HR & Employee Overview</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "16px",
          marginBottom: "24px",
        }}
      >
        <div style={{ border: "1px solid #e5e7eb", padding: "16px", borderRadius: "8px" }}>
          <p style={{ margin: 0, color: "#6b7280" }}>Total Employees</p>
          <h3 style={{ margin: "6px 0 0" }}>{totalEmployees}</h3>
        </div>
        <div style={{ border: "1px solid #e5e7eb", padding: "16px", borderRadius: "8px" }}>
          <p style={{ margin: 0, color: "#6b7280" }}>Active Staff</p>
          <h3 style={{ margin: "6px 0 0" }}>{activeCount}</h3>
        </div>
        <div style={{ border: "1px solid #e5e7eb", padding: "16px", borderRadius: "8px" }}>
          <p style={{ margin: 0, color: "#6b7280" }}>Average Salary</p>
          <h3 style={{ margin: "6px 0 0" }}>${avgSalary.toLocaleString()}</h3>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "12px",
        }}
      >
        <h3 style={{ margin: 0 }}>Team Snapshot</h3>
        <button onClick={onNavigateToEmployees}>Manage All Employees</button>
      </div>

      <DataTable columns={summaryColumns} rows={employees} />
    </div>
  );
}

export default DashboardPage;