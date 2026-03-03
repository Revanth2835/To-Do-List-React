import React, { useEffect, useState } from "react";
import "./App.css";

const TodoList = () => {
  const savedTasks = JSON.parse(localStorage.getItem("tasks"));
  const [task, setTask] = useState(
    savedTasks ? savedTasks : ["Thank Yourself "]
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
    const updatedTasks = task.filter((_,i)=> i!==index);
    setTask(updatedTasks);
  };

  const onMoveupTask = (index) => {
    if (index === 0) return;
    const updatedTasks = [...task];
    [updatedTasks[index], updatedTasks[index - 1]] = [updatedTasks[index - 1], updatedTasks[index]];
    setTask(updatedTasks);
  };

  const onMoveDownTask = (index) => {
    if (index === task.length - 1) return;
    const updatedTasks = [...task];
    [updatedTasks[index], updatedTasks[index + 1]] = [updatedTasks[index + 1], updatedTasks[index]];
    setTask(updatedTasks);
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
            <div className="button-group">
              <button className="move-btn" onClick={() => onMoveupTask(index)}>
                👆
              </button>
              <button className="move-btn" onClick={() => onMoveDownTask(index)}>
                👇
              </button>
              <button className="delete-btn" onClick={() => onDeleteTask(index)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </div>
);
};

export default TodoList;