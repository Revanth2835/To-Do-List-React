import React, { useEffect, useState } from "react";
import "./App.css";

const TodoList = () => {
  const savesTasks = JSON.parse(localStorage.getItem("tasks"));
  const [task, setTask] = useState(
    savesTasks ? savesTasks : ["Thank Yourself "]
  );
  useEffect(()=>{
    localStorage.setItem("tasks", JSON.stringify(task));
  },[task])

  const [newTask, setNewTask] = useState("");

  const onChangeInput = (e) => {
    setNewTask(e.target.value);
  };

  const onAddTask = () => {
    if (newTask.trim() === "") return;

    setTask((prevTasks) => [...prevTasks, newTask]);
    setNewTask("");
  };

  const onDeleteTask = (index) => {
    setTask((prevTasks) =>
      prevTasks.filter((_, i) => i !== index)
    );
  };

  return (
  <div className="main-container">
    <div className="todo-card">
      <h1 className="text">To-Do List</h1>

      <div className="input-container">
        <input
          type="text"
          value={newTask}
          onChange={onChangeInput}
          placeholder="Enter a task..."
        />
        <button onClick={onAddTask} className="button">
          Add
        </button>
      </div>

      <ul>
        {task.map((item, index) => (
          <li key={index}>
            <span>{item}</span>
            <button onClick={() => onDeleteTask(index)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  </div>
);
};

export default TodoList;