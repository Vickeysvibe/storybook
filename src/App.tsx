import { useEffect, useState } from "react";
import InputField from "./components/InputField/InputField";
import DataTable from "./components/DataTable/DataTable";
import "./App.css";

export default function App() {
  const [theme, setTheme] = useState("light");
  const [inputValue, setInputValue] = useState("");
  const [passwordValue, setPasswordValue] = useState("");
  const [selectedTableRows, setSelectedTableRows] = useState([]);

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  const tableData = [
    { id: 1, name: "John Brown", age: 32, status: "Active", role: "Admin" },
    { id: 2, name: "Jim Green", age: 42, status: "Inactive", role: "User" },
    { id: 3, name: "Joe Black", age: 30, status: "Active", role: "User" },
    { id: 4, name: "Jane Doe", age: 28, status: "Pending", role: "Guest" },
    { id: 5, name: "Peter Pan", age: 18, status: "Active", role: "User" },
  ];

  interface Column<T> {
    key: string;
    title: string;
    dataIndex: keyof T;
    sortable?: boolean;
    render?: (value: T[keyof T], record: T) => React.ReactNode;
  }

  const tableColumns: Column<(typeof tableData)[0]>[] = [
    { key: "name", title: "Name", dataIndex: "name", sortable: true },
    { key: "age", title: "Age", dataIndex: "age", sortable: true },
    {
      key: "status",
      title: "Status",
      dataIndex: "status",
      sortable: true,
      render: (status) => {
        const statusColor = {
          Active:
            "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
          Inactive: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
          Pending:
            "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
        }[status];
        return (
          <span
            className={`px-2 py-1 text-xs font-medium rounded-full ${statusColor}`}
          >
            {status}
          </span>
        );
      },
    },
    { key: "role", title: "Role", dataIndex: "role" },
  ];

  const [tableLoading, setTableLoading] = useState(false);
  const [tableDataState, setTableDataState] = useState(tableData);

  const toggleTableLoading = () => {
    setTableLoading(true);
    setTimeout(() => setTableLoading(false), 2000);
  };

  const toggleTableEmpty = () => {
    if (tableDataState.length > 0) {
      setTableDataState([]);
    } else {
      setTableDataState(tableData);
    }
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 min-h-screen p-4 sm:p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
            UI Component Showcase
          </h1>
          <button
            onClick={toggleTheme}
            className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-sm font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          >
            Switch to {theme === "light" ? "Dark" : "Light"} Mode
          </button>
        </header>

        {/* --- InputField Section --- */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold border-b border-gray-300 dark:border-gray-600 pb-2 mb-6">
            InputField Component
          </h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-medium mb-4">Variants & States</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <InputField
                  id="outlined"
                  label="Outlined"
                  placeholder="Outlined"
                  variant="outlined"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  clearable
                  onClear={() => setInputValue("")}
                />
                <InputField
                  id="filled"
                  label="Filled"
                  placeholder="Filled"
                  variant="filled"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  clearable
                  onClear={() => setInputValue("")}
                />
                <InputField
                  id="ghost"
                  label="Ghost"
                  placeholder="Ghost"
                  variant="ghost"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  clearable
                  onClear={() => setInputValue("")}
                />
                <InputField
                  id="invalid"
                  label="Invalid"
                  placeholder="Invalid input"
                  errorMessage="This field is required."
                  invalid
                />
                <InputField
                  id="disabled"
                  label="Disabled"
                  placeholder="Cannot edit"
                  disabled
                />
                <InputField
                  id="loading"
                  label="Loading"
                  placeholder="Fetching data..."
                  loading
                />
              </div>
            </div>
            <div>
              <h3 className="text-lg font-medium mb-4">Sizes</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                <InputField
                  id="sm"
                  label="Small"
                  placeholder="Small size"
                  size="sm"
                />
                <InputField
                  id="md"
                  label="Medium (Default)"
                  placeholder="Medium size"
                  size="md"
                />
                <InputField
                  id="lg"
                  label="Large"
                  placeholder="Large size"
                  size="lg"
                />
              </div>
            </div>
            <div>
              <h3 className="text-lg font-medium mb-4">Special Types</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <InputField
                  id="password"
                  label="Password"
                  type="password"
                  placeholder="Enter your password"
                  helperText="Password must be at least 8 characters."
                  value={passwordValue}
                  onChange={(e) => setPasswordValue(e.target.value)}
                />
                <InputField
                  id="password-clearable"
                  label="Password with Clear"
                  type="password"
                  placeholder="Enter another password"
                  value={passwordValue}
                  onChange={(e) => setPasswordValue(e.target.value)}
                  clearable
                  onClear={() => setPasswordValue("")}
                />
              </div>
            </div>
          </div>
        </section>

        {/* --- DataTable Section --- */}
        <section>
          <h2 className="text-2xl font-semibold border-b border-gray-300 dark:border-gray-600 pb-2 mb-6">
            DataTable Component
          </h2>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <button
                onClick={toggleTableLoading}
                className="px-4 py-2 rounded-lg bg-blue-500 text-white text-sm font-medium hover:bg-blue-600 transition-colors"
              >
                Toggle Loading State
              </button>
              <button
                onClick={toggleTableEmpty}
                className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 text-sm font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                Toggle Empty State
              </button>
            </div>
            <DataTable
              data={tableDataState}
              columns={tableColumns}
              loading={tableLoading}
              selectable
              onRowSelect={(rows) => setSelectedTableRows(rows)}
              rowKey="id"
            />
            <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm">
              <h4 className="font-semibold mb-2">Selected Rows:</h4>
              {selectedTableRows.length > 0 ? (
                <pre className="whitespace-pre-wrap">
                  <code>
                    {JSON.stringify(
                      selectedTableRows.map((r) => r.name),
                      null,
                      2
                    )}
                  </code>
                </pre>
              ) : (
                <p className="text-gray-500 dark:text-gray-400">
                  No rows selected.
                </p>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
