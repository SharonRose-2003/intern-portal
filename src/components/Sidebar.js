import { useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  return (
    <div className="sidebar">
      <h3>Portal</h3>

      <button onClick={() => navigate("/admin-dashboard")}>
        Dashboard
      </button>

      <button onClick={() => navigate("/tasks")}>
        Tasks
      </button>

      <button onClick={() => {
        localStorage.removeItem("loggedInUser");
        navigate("/login");
      }}>
        Logout
      </button>
    </div>
  );
}

export default Sidebar;