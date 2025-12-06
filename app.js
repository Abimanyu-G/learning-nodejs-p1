const cors = require("cors");
const express = require("express");

const app = express();
app.use(cors());
app.use(express.json());

let todos = [{text: "new empire"}];

app.get("/", (req,res) =>{
    res.json(todos);
})

app.post("/", (req, res) =>{
    const newTodo = {text: req.body.text};
    todos.push(newTodo);
    res.json(newTodo);
})

app.listen(3000, () => console.log("server isss running"));