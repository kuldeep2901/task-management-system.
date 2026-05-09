const { z } = require('zod');

const createTaskSchema = z.object({
  title: z.string().min(1).max(200),
  description: z.string().max(1000).optional().default(''),
  dueDate: z.string().datetime().optional().nullable(),
});

const updateTaskSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  description: z.string().max(1000).optional(),
  dueDate: z.string().datetime().optional().nullable(),
  isCompleted: z.boolean().optional(),
});

const filterSchema = z.object({
  status: z.enum(['all', 'completed', 'pending']).optional().default('all'),
});

module.exports = { createTaskSchema, updateTaskSchema, filterSchema };

