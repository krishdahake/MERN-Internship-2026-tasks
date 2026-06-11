const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Task = require("./models/Task");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// Home Route
app.get("/", (req, res) => {
  res.send("Server Running");
});

// Create Task
app.post("/add", async (req, res) => {
  try {
    const task = new Task({
      text: req.body.text,
    });

    await task.save();

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json(error);
  }
});

// Read Tasks
app.get("/tasks", async (req, res) => {
  try {
    const tasks = await Task.find();

    res.json(tasks);
  } catch (error) {
    res.status(500).json(error);
  }
});

// Update Task
app.put("/update/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { text } = req.body;

    const updatedTask = await Task.findByIdAndUpdate(
      id,
      { text },
      { new: true }
    );

    res.json(updatedTask);
  } catch (error) {
    res.status(500).json(error);
  }
});

// Delete Task
app.delete("/delete/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await Task.findByIdAndDelete(id);

    res.json({
      message: "Task deleted successfully",
    });
  } catch (error) {
    res.status(500).json(error);
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});