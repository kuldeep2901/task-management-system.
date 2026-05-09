const Task = require('../models/Task.model');
const { createTaskSchema, updateTaskSchema, filterSchema } = require('../validators/task.validators');

function toValidationError(zodError) {
  return {
    statusCode: 400,
    message: 'Validation failed',
    details: zodError.issues.map((i) => ({ path: i.path.join('.'), message: i.message })),
  };
}

async function createTask(req, res, next) {
  try {
    const parsed = createTaskSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json(toValidationError(parsed.error));

    const { title, description, dueDate } = parsed.data;

    const task = await Task.create({
      userId: req.user.userId,
      title,
      description,
      dueDate: dueDate ? new Date(dueDate) : null,
      isCompleted: false,
    });

    res.status(201).json({ task });
  } catch (err) {
    next(err);
  }
}

async function getTasks(req, res, next) {
  try {
    const parsed = filterSchema.safeParse(req.query);
    if (!parsed.success) return res.status(400).json(toValidationError(parsed.error));

    const status = parsed.data.status;
    const query = { userId: req.user.userId };

    if (status === 'completed') query.isCompleted = true;
    if (status === 'pending') query.isCompleted = false;

    const tasks = await Task.find(query).sort({ createdAt: -1 });
    res.json({ tasks });
  } catch (err) {
    next(err);
  }
}

async function updateTask(req, res, next) {
  try {
    const { id } = req.params;

    const parsed = updateTaskSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json(toValidationError(parsed.error));

    const update = parsed.data;
    if (update.dueDate !== undefined) {
      update.dueDate = update.dueDate ? new Date(update.dueDate) : null;
    }

    const task = await Task.findOneAndUpdate(
      { _id: id, userId: req.user.userId },
      { $set: update },
      { new: true }
    );

    if (!task) return res.status(404).json({ message: 'Task not found' });

    res.json({ task });
  } catch (err) {
    next(err);
  }
}

async function deleteTask(req, res, next) {
  try {
    const { id } = req.params;

    const task = await Task.findOneAndDelete({ _id: id, userId: req.user.userId });
    if (!task) return res.status(404).json({ message: 'Task not found' });

    res.json({ message: 'Task deleted' });
  } catch (err) {
    next(err);
  }
}

async function markCompleted(req, res, next) {
  try {
    const { id } = req.params;

    const task = await Task.findOneAndUpdate(
      { _id: id, userId: req.user.userId },
      { $set: { isCompleted: true } },
      { new: true }
    );

    if (!task) return res.status(404).json({ message: 'Task not found' });

    res.json({ task });
  } catch (err) {
    next(err);
  }
}

module.exports = { createTask, getTasks, updateTask, deleteTask, markCompleted };

