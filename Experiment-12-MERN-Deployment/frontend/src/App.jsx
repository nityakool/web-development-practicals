
import { useEffect, useState } from "react";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

function App() {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");

    async function loadTasks() {
        const res = await fetch(`${API}/tasks`);
        const data = await res.json();
        setTasks(data);
    }

    useEffect(() => {
        loadTasks();
    }, []);

    async function addTask(e) {
        e.preventDefault();
        if (!title.trim()) return;

        await fetch(`${API}/tasks`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title })
        });

        setTitle("");
        loadTasks();
    }

    async function deleteTask(id) {
        await fetch(`${API}/tasks/${id}`, {
            method: "DELETE"
        });
        loadTasks();
    }

    return (
        <div className="container">
            <h1>Student Task Manager</h1>
            <p>MERN Stack Application</p>

            <form onSubmit={addTask}>
                <input
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    placeholder="Enter a task"
                />
                <button>Add Task</button>
            </form>

            <ul>
                {tasks.map(task => (
                    <li key={task._id}>
                        {task.title}
                        <button onClick={() => deleteTask(task._id)}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default App;
