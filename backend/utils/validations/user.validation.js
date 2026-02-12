const Validation = require('./index');
const { z } = require('zod');

const createUserValidation = (req, res, next) => {
  const schema = z.object({
    firstName: z.string().min(3, 'First name should be at least 3 characters'),
    lastName: z.string().min(3, 'Last name should be at least 3 characters'),
    category: z.enum(['Admin', 'Staff', 'Manager']).optional()
  });

  const valid = Validation(schema, req.body);
  if (valid.isValid) {
    req.body = valid.data;
    next();
  } else {
    return res.status(400).json(valid.error);
  }
};

const updateUserValidation = (req, res, next) => {
  const schema = z.object({
    firstName: z.string().min(3, 'First name should be at least 3 characters'),
    lastName: z.string().min(3, 'Last name should be at least 3 characters'),
    category: z.enum(['Admin', 'Staff', 'Manager']).optional()
  }).refine(data => data.firstName || data.lastName || data.category, {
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

module.exports = { createUserValidation, updateUserValidation };