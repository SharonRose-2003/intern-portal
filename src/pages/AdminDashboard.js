import Sidebar from "../components/Sidebar";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

function AdminDashboard() {
  return (
    <div className="layout">
      <Sidebar />

      <div className="main">
        <h2>Admin Dashboard</h2>

        <TaskForm />
        <TaskList />
      </div>
    </div>
  );
}

export default AdminDashboard;