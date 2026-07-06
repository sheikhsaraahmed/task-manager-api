const knex = require('../db/knex');

// GET /api/tasks
async function getTasks(req, res) {
  try {
    const tasks = await knex('tasks').where({ user_id: req.user.id });
    res.json(tasks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
}

// GET /api/tasks/:id
async function getTaskById(req, res) {
  try {
    const task = await knex('tasks')
      .where({ id: req.params.id, user_id: req.user.id })
      .first();

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
}

// POST /api/tasks
async function createTask(req, res) {
  try {
    const { title, description, status, due_date } = req.body;

    if (!title) {
      return res.status(400).json({ error: 'Title is required' });
    }

    const [newTask] = await knex('tasks')
      .insert({
        title,
        description,
        status,
        due_date,
        user_id: req.user.id,
      })
      .returning('*');

    res.status(201).json(newTask);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
}

// PUT /api/tasks/:id
async function updateTask(req, res) {
  try {
    const { title, description, status, due_date } = req.body;

    const task = await knex('tasks')
      .where({ id: req.params.id, user_id: req.user.id })
      .first();

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const [updatedTask] = await knex('tasks')
      .where({ id: req.params.id })
      .update({ title, description, status, due_date, updated_at: new Date() })
      .returning('*');

    res.json(updatedTask);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
}

// DELETE /api/tasks/:id
async function deleteTask(req, res) {
  try {
    const task = await knex('tasks')
      .where({ id: req.params.id, user_id: req.user.id })
      .first();

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    await knex('tasks').where({ id: req.params.id }).del();
    res.json({ message: 'Task deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Something went wrong' });
  }
}

module.exports = { getTasks, getTaskById, createTask, updateTask, deleteTask };