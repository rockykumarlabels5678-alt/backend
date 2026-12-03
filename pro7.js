const express = require("express");

const app = express();

app.use(express.json());

let tasks = [];

app.post("/tasks", (req, res) => {
    const { title, status } = req.body;

    const task = {
        id: tasks.length + 1,
        title: title,
        status: status
    };

    tasks.push(task);

    res.json({
        message: "Task added successfully",
        task: task
    });
});

app.get("/tasks", (req, res) => {
    res.json(tasks);
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});