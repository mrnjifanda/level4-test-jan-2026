require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Enable CORS for frontend
app.use(cors({
  origin: 'http://localhost:3000', // Next.js default port
  credentials: true
}));

app.use(express.json());
const PORT = process.env.PORT || 5000;
const DATABASE_URL = process.env.DATABASE_URL || 'mongodb://127.0.0.1:27017/contactsdb';

const controller = require('./src/controllers/contact.controller');
const userController = require('./src/controllers/user.controller');
const userValidation = require('./utils/validations/user.validation');
const contactValidation = require('./utils/validations/contact.validation');

app.post('/addUser', userValidation.validate(userValidation.createUserSchema), userController.createUser);
app.get('/users', userController.getUsers);
app.get('/users/:id', userController.getUserById);
app.put('/users/:id', userValidation.validate(userValidation.updateUserSchema), userController.updateUser);
app.delete('/users/:id', userController.deleteUser);

// contact
app.get('/contacts', controller.getContacts);
app.get('/contacts/:id', controller.getContactById);
app.post('/contacts', contactValidation.validate(contactValidation.createContactSchema), controller.createContact);
app.put('/contacts/:id', contactValidation.validate(contactValidation.updateContactSchema), controller.updateContact);
app.delete('/contacts/:id', controller.deleteContact);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

mongoose.connect(DATABASE_URL)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('Failed to connect to MongoDB', err));
