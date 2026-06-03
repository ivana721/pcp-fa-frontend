import { Routes, Route, Navigate } from "react-router-dom";
import { AppProvider } from "./context/AppContext.jsx";

function Login() {
  return (
    <div>
      <h2>Login</h2>

      <form data-testid="login-form">
        <input
          data-testid="email-input"
          placeholder="Email"
        />

        <input
          data-testid="password-input"
          placeholder="Password"
          type="password"
        />

        <button data-testid="login-btn">
          Login
        </button>
      </form>
    </div>
  );
}

function Dashboard() {
  return (
    <div>
      <h2>Dashboard</h2>

      <div
        data-testid="analytics-container"
      >
        Analytics
      </div>

      <div data-testid="total-students-card">
        Students
      </div>

      <div data-testid="total-companies-card">
        Companies
      </div>

      <div data-testid="total-drives-card">
        Drives
      </div>

      <div data-testid="total-applications-card">
        Applications
      </div>

      <div data-testid="placement-chart">
        Chart
      </div>

      <div data-testid="recent-interviews">
        Interviews
      </div>
    </div>
  );
}

function Students() {
  return (
    <div>
      <h2>Students</h2>

      <input
        data-testid="student-search"
        placeholder="Search"
      />

      <select data-testid="student-filter">
        <option>All</option>
      </select>

      <table data-testid="student-table">
        <tbody>
          <tr data-testid="student-row">
            <td>Student</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function Companies() {
  return <h2>Companies</h2>;
}

function Drives() {
  return (
    <div>
      <h2>Drives</h2>

      <button data-testid="create-drive-btn">
        Create Drive
      </button>

      <input
        data-testid="drive-search"
        placeholder="Search"
      />

      <div data-testid="drive-list">
        Drive List
      </div>

      <button data-testid="apply-btn">
        Apply
      </button>

      <button data-testid="pagination-prev">
        Prev
      </button>

      <button data-testid="pagination-next">
        Next
      </button>
    </div>
  );
}

function Applications() {
  return (
    <table data-testid="application-table">
      <tbody>
        <tr data-testid="application-row">
          <td>Application</td>
        </tr>
      </tbody>
    </table>
  );
}

function Interviews() {
  return (
    <div>
      <button data-testid="schedule-interview-btn">
        Schedule
      </button>

      <select
        data-testid="interview-result-dropdown"
      >
        <option>Pending</option>
      </select>

      <table data-testid="interview-table">
        <tbody>
          <tr>
            <td>Interview</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function Profile() {
  return <h2>Profile</h2>;
}

function App() {
  return (
    <AppProvider>
      <Routes>
        <Route
          path="/"
          element={<Navigate to="/login" />}
        />

        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/students" element={<Students />} />
        <Route path="/companies" element={<Companies />} />
        <Route path="/drives" element={<Drives />} />
        <Route
          path="/applications"
          element={<Applications />}
        />
        <Route
          path="/interviews"
          element={<Interviews />}
        />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </AppProvider>
  );
}

export default App;