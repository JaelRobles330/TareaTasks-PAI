const express = require('express');
const tasksRoutes = require('./routes/tasks');

const app = express();
const port = 3000;

app.use(express.json());
app.use("/tasks", tasksRoutes);

app.get("/", (req, res) => {
  res.json("Mi primer backend");
});

app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
});
