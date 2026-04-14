const express = require('express');
const taskRoutes = require('./routes/tasks');

const app = express();
app.use(express.json());
app.use('/tasks', taskRoutes);
app.use((req, res) => res.status(404).json({ error: 'Route not found.' }));
app.use((err, req, res, next) => res.status(500).json({ error: 'Internal server error.' }));

app.listen(3000, () => console.log('Task Manager API running on http://localhost:3000'));
module.exports = app;
