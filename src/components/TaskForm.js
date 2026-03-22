import { useState } from "react";

function TaskForm() {
  const [task, setTask] = useState({
    title: "",
    assignedTo: "",
    description: "",
  });

  const user = JSON.parse(localStorage.getItem("loggedInUser"));

  const handleChange = (e) => {
    setTask({ ...task, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const existingTasks = JSON.parse(localStorage.getItem("tasks")) || [];

    const newTask = {
      ...task,
      assignedBy: user.name,
    };

    localStorage.setItem("tasks", JSON.stringify([...existingTasks, newTask]));

    alert("Task Added!");
    setTask({ title: "", assignedTo: "", description: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <h3>Create Task</h3>

      <input
        name="title"
        placeholder="Task Title"
        value={task.title}
        onChange={handleChange}
        required
      />

      <input
        name="assignedTo"
        placeholder="Assign To"
        value={task.assignedTo}
        onChange={handleChange}
        required
      />

      <textarea
        name="description"
        placeholder="Task Description"
        value={task.description}
        onChange={handleChange}
        required
      />

      <button type="submit">Add Task</button>
    </form>
  );
}

export default TaskForm;