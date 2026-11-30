
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log(err.message));

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    }
});

const Task = mongoose.model("Task", taskSchema);

// Home route
app.get("/", (req, res) => {
    res.send("MERN Task Manager API is running");
});

// Get all tasks
app.get("/tasks", async (req, res) => {
    const tasks = await Task.find();
    res.json(tasks);
});

// Add a task
app.post("/tasks", async (req, res) => {
    const task = new Task({ title: req.body.title });
    await task.save();
    res.json(task);
});

// Delete a task
app.delete("/tasks/:id", async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Task deleted" });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
