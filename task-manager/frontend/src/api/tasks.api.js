import { api } from './client';

export async function fetchTasks({ status = 'all' } = {}) {
  const res = await api.get('/api/tasks', { params: { status } });
  return res.data;
}

export async function createTask({ title, description, dueDate }) {
  const res = await api.post('/api/tasks', { title, description, dueDate });
  return res.data;
}

export async function updateTask({ id, payload }) {
  const res = await api.patch(`/api/tasks/${id}`, payload);
  return res.data;
}

export async function deleteTask(id) {
  const res = await api.delete(`/api/tasks/${id}`);
  return res.data;
}

export async function completeTask(id) {
  const res = await api.post(`/api/tasks/${id}/complete`);
  return res.data;
}

