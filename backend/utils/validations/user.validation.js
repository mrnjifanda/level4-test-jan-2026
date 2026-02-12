const { z } = require('zod');

const createUserSchema = z.object({
  firstName: z.string().min(3, 'First name is required'),
  lastName: z.string().min(3, 'Last name is required'),
  category: z.string().optional(),
});

const updateUserSchema = createUserSchema.partial().refine((obj) => Object.keys(obj).length > 0, {
  message: 'At least one field must be provided for update',
});

const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    const errors = result.error.errors.map((e) => ({ path: e.path.join('.'), message: e.message }));
    return res.status(400).json({ errors });
  }
  req.body = result.data;
  return next();
};

module.exports = { createUserSchema, updateUserSchema, validate };
