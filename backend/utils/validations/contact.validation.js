const { z } = require('zod');
const Validation = require('./index');

const createContactValidation = (req, res, next) => {
  const schema = z.object({
    fullName: z.string().min(3, 'Full name is required'),
    phone: z.string().min(9, 'Phone must be at least 9 characters'),
    email: z.string().email('Invalid email'),
    added_by: z.string().min(1, 'added_by is required')
  });

  const valid = Validation(schema, req.body);
  if (valid.isValid) {
    req.body = valid.data;
    next();
  } else {
    return res.status(400).json(valid.error);
  }
};

const updateContactValidation = (req, res, next) => {
  const schema = z.object({
    fullName: z.string().min(3).optional(),
    phone: z.string().min(9).optional(),
    email: z.string().email('Invalid email').optional(),
    added_by: z.string().min(1).optional()
  }).refine(data => data.fullName || data.phone || data.email || data.added_by, {
    message: 'At least one field must be provided to update'
  });

  const valid = Validation(schema, req.body);
  if (valid.isValid) {
    req.body = valid.data;
    next();
  } else {
    return res.status(400).json(valid.error);
  }
};

module.exports = { createContactValidation, updateContactValidation };
