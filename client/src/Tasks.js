import axios from "axios";
import { useEffect, useState } from "react";

const API = "http://localhost:5001"; 

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const token = localStorage.getItem("token");

  const fetchTasks = async () => {
    const res = await axios.get(`${API}/api/tasks`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    setTasks(res.data.tasks);
  };

  const createTask = async () => {
    if (!title) return;

    await axios.post(
      `${API}/api/tasks`,
      { title },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    setTitle("");
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`${API}/api/tasks/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    fetchTasks();
  };

  const updateTask = async (id) => {
    const newTitle = prompt("Enter new title:");
    if (!newTitle) return;

    await axios.put(
      `${API}/api/tasks/${id}`,
      { title: newTitle },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    fetchTasks();
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div>
      <h2>Tasks</h2>

      {/* CREATE */}
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="New task"
      />
      <button onClick={createTask}>Add</button>

      <hr />

      {/* LIST */}
      {tasks.map((t) => (
        <div key={t._id}>
          <span>{t.title}</span>

          <button onClick={() => updateTask(t._id)}>Edit</button>
          <button onClick={() => deleteTask(t._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}