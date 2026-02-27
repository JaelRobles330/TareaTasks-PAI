const fs = require("fs");
const path = require("path");

const taskFile = path.join(__dirname, "../data/tasks.txt");

const readTask = () => {
  try {
    if (!fs.existsSync(taskFile)) {
      return [];
    }
    const data = fs.readFileSync(taskFile, "utf-8");
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
};

const saveTask = (tasks) => {
  fs.writeFileSync(taskFile, JSON.stringify(tasks, null, 2));
};

exports.createTask = (req, res) => {
  const newTask = {
    id: Date.now().toString(),
    title: req.body.title,
    completed: false,
  };

  const tasks = readTask();
  tasks.push(newTask);
  saveTask(tasks);
  res.json(newTask);
};

exports.getAllTasks = (req, res) => {
  const tasks = readTask();
  res.json(tasks);
};

exports.deleteTask = (req, res) => {
  let tasks = readTask();
  const id = req.params.id;
  tasks = tasks.filter((task) => task.id !== id);
  saveTask(tasks);
  res.json({message: 'Tarea eliminada con exito, no ha quedado registro de esta tarea, y se ha elimnado por siempre de la faz de la Tierra'});
};

exports.updateTask = (req, res) => {
  const tasks = readTask();
  const updatedTasks = tasks.map((t) => {

    if (t.id === req.params.id) {
      return {
        id: t.id,
        title: req.body.title,
        completed: req.body.completed || false
      };
    } else {
      return t;
    }
  });

  saveTask(updatedTasks);
  res.json({ message: 'Tarea actualizada' });
};