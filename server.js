const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// 🔗 Put your MongoDB Atlas connection link here
mongoose.connect("mongodb://rijumitra30_db_user:uPfDpxPhS7VpEc7y@ac-ufn9fmk-shard-00-00.npqqlw0.mongodb.net:27017,ac-ufn9fmk-shard-00-01.npqqlw0.mongodb.net:27017,ac-ufn9fmk-shard-00-02.npqqlw0.mongodb.net:27017/?ssl=true&replicaSet=atlas-cf0y7i-shard-0&authSource=admin&appName=Cluster0/todoDB")
.then(() => console.log("Connected to DB"))
.catch(err => console.log(err));

// Schema (structure of task)
const TaskSchema = new mongoose.Schema({
    text: String
});

const Task = mongoose.model("Task", TaskSchema);

// Add task
app.post("/add", async (req, res) => {
    const newTask = new Task({ text: req.body.text });
    await newTask.save();
    res.send("Task added");
});

// Get all tasks
app.get("/tasks", async (req, res) => {
    const tasks = await Task.find();
    res.json(tasks);
});

// Delete task
app.delete("/delete/:id", async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.send("Deleted");
});

// Start server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});