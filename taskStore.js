let tasks = [];
let nextId = 1;

function getAllTasks({ status, sort } = {}) {
  let result = [...tasks];
  if (status) {
    if (!['pending', 'done'].includes(status))
      throw new Error('Invalid status. Use "pending" or "done".');
    result = result.filter((t) => t.status === status);
  }
  if (sort === 'createdAt')
    result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  return result;
}

function getTaskById(id) {
  return tasks.find((t) => t.id === id) || null;
}

function createTask({ title, description = '' }) {
  const task = { id: nextId++, title, description, status: 'pending', createdAt: new Date().toISOString() };
  tasks.push(task);
  return task;
}

function updateTask(id, { title, description }) {
  const task = getTaskById(id);
  if (!task) return null;
  if (title !== undefined) task.title = title;
  if (description !== undefined) task.description = description;
  return task;
}

function markTaskDone(id) {
  const task = getTaskById(id);
  if (!task) return null;
  task.status = 'done';
  return task;
}

function deleteTask(id) {
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return false;
  tasks.splice(index, 1);
  return true;
}

module.exports = { getAllTasks, getTaskById, createTask, updateTask, markTaskDone, deleteTask };
