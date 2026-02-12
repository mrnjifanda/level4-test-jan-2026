const { z } = require('zod');

const createContactSchema = z.object({
  fullName: z.string().min(6, 'Full name is required'),
  phone: z.string().min(9, 'Phone is required'),
  email: z.string().email('Invalid email').optional(),
  addedBy: z.string().optional(),
  category: z.string().optional(),
});

const updateContactSchema = createContactSchema.partial().refine((obj) => Object.keys(obj).length > 0, {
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

module.exports = {
  createContactSchema,
  updateContactSchema,
  validate,
};
