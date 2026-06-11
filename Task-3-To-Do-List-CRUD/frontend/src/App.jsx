import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  // Fetch Tasks
  const fetchTasks = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/tasks"
      );

      setTasks(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add Task
  const addTask = async () => {
    if (!text.trim()) {
      alert("Task cannot be empty");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/add",
        { text }
      );

      setTasks([...tasks, res.data]);
      setText("");
    } catch (error) {
      console.log(error);
    }
  };

  // Delete Task
  const deleteTask = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/delete/${id}`
      );

      setTasks(
        tasks.filter(
          (task) => task._id !== id
        )
      );
    } catch (error) {
      console.log(error);
    }
  };

  // Start Editing
  const startEdit = (task) => {
    setEditingId(task._id);
    setEditText(task.text);
  };

  // Save Task
  const saveTask = async (id) => {
    try {
      const res = await axios.put(
        `http://localhost:5000/update/${id}`,
        {
          text: editText,
        }
      );

      setTasks(
        tasks.map((task) =>
          task._id === id
            ? res.data
            : task
        )
      );

      setEditingId(null);
      setEditText("");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "600px",
        margin: "auto",
      }}
    >
      <h1>MERN CRUD Todo App</h1>

      <input
        type="text"
        placeholder="Enter task"
        value={text}
        onChange={(e) =>
          setText(e.target.value)
        }
      />

      <button onClick={addTask}>
        Add Task
      </button>

      <hr />

      <ul>
        {tasks.map((task) => (
          <li
            key={task._id}
            style={{
              marginBottom: "10px",
            }}
          >
            {editingId === task._id ? (
              <>
                <input
                  value={editText}
                  onChange={(e) =>
                    setEditText(
                      e.target.value
                    )
                  }
                />

                <button
                  onClick={() =>
                    saveTask(task._id)
                  }
                >
                  Save
                </button>
              </>
            ) : (
              <>
                {task.text}

                <button
                  onClick={() =>
                    startEdit(task)
                  }
                  style={{
                    marginLeft: "10px",
                  }}
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    deleteTask(task._id)
                  }
                  style={{
                    marginLeft: "5px",
                  }}
                >
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;