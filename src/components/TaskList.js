function TaskList() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  const user = JSON.parse(localStorage.getItem("loggedInUser"));

  const filteredTasks =
    user.role === "admin"
      ? tasks
      : tasks.filter((t) => t.assignedTo === user.name);

  return (
    <div className="task-list">
      <h3>Tasks</h3>

      {filteredTasks.map((task, index) => (
        <div key={index} className="task-card">
          <h4>{task.title}</h4>
          <p><b>Assigned To:</b> {task.assignedTo}</p>
          <p><b>Assigned By:</b> {task.assignedBy}</p>
          <p>{task.description}</p>
        </div>
      ))}
    </div>
  );
}

export default TaskList;