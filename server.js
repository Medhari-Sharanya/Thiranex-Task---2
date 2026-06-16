const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

const FILE = path.join(__dirname, "tasks.json");

app.get("/tasks", (req, res) => {
    const tasks = JSON.parse(fs.readFileSync(FILE));
    res.json(tasks);
});

app.post("/tasks", (req, res) => {

    const tasks = JSON.parse(fs.readFileSync(FILE));

    const task = {
        id: Date.now(),
        title: req.body.title
    };

    tasks.push(task);

    fs.writeFileSync(
        FILE,
        JSON.stringify(tasks, null, 2)
    );

    res.json(task);
});

app.delete("/tasks/:id", (req, res) => {

    let tasks = JSON.parse(fs.readFileSync(FILE));

    tasks = tasks.filter(
        task => task.id != req.params.id
    );

    fs.writeFileSync(
        FILE,
        JSON.stringify(tasks, null, 2)
    );

    res.json({
        message: "Deleted"
    });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});