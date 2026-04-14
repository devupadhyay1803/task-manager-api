const express = require('express');
const router = express.Router();
const store = require('../taskStore');

function parseId(param) {
  const id = parseInt(param, 10);
  return isNaN(id) ? null : id;
}

router.post('/', (req, res) => {
  const { title, description } = req.body;
  if (!title || typeof title !== 'string' || title.trim() === '')
    return res.status(400).json({ error: 'title is required and must be a non-empty string.' });
  if (description !== undefined && typeof description !== 'string')
    return res.status(400).json({ error: 'description must be a string.' });
  res.status(201).json(store.createTask({ title: title.trim(), description: description?.trim() }));
});

router.get('/', (req, res) => {
  try {
    res.status(200).json(store.getAllTasks({ status: req.query.status, sort: req.query.sort }));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get('/:id', (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) return res.status(400).json({ error: 'Task ID must be a valid integer.' });
  const task = store.getTaskById(id);
  if (!task) return res.status(404).json({ error: `Task with ID ${id} not found.` });
  res.status(200).json(task);
});

router.put('/:id', (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) return res.status(400).json({ error: 'Task ID must be a valid integer.' });
  const { title, description } = req.body;
  if (title === undefined && description === undefined)
    return res.status(400).json({ error: 'Provide at least one field: title or description.' });
  if (title !== undefined && (typeof title !== 'string' || title.trim() === ''))
    return res.status(400).json({ error: 'title must be a non-empty string.' });
  if (description !== undefined && typeof description !== 'string')
    return res.status(400).json({ error: 'description must be a string.' });
  const task = store.updateTask(id, { title: title?.trim(), description: description?.trim() });
  if (!task) return res.status(404).json({ error: `Task with ID ${id} not found.` });
  res.status(200).json(task);
});

router.patch('/:id/done', (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) return res.status(400).json({ error: 'Task ID must be a valid integer.' });
  const task = store.markTaskDone(id);
  if (!task) return res.status(404).json({ error: `Task with ID ${id} not found.` });
  res.status(200).json(task);
});

router.delete('/:id', (req, res) => {
  const id = parseId(req.params.id);
  if (id === null) return res.status(400).json({ error: 'Task ID must be a valid integer.' });
  const deleted = store.deleteTask(id);
  if (!deleted) return res.status(404).json({ error: `Task with ID ${id} not found.` });
  res.status(200).json({ message: `Task ${id} deleted successfully.` });
});

router.all('/', (req, res) => res.status(405).json({ error: `Method ${req.method} not allowed.` }));
router.all('/:id', (req, res) => res.status(405).json({ error: `Method ${req.method} not allowed.` }));
router.all('/:id/done', (req, res) => res.status(405).json({ error: `Method ${req.method} not allowed.` }));

module.exports = router;
