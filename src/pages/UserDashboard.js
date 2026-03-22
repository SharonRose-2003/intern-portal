import Sidebar from "../components/Sidebar";
import TaskList from "../components/TaskList";

function UserDashboard() {
  return (
    <div className="layout">
      <Sidebar />

      <div className="main">
        <h2>Intern Dashboard</h2>

        <TaskList />
      </div>
    </div>
  );
}

export default UserDashboard;