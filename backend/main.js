require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const contactController = require('./src/controllers/contact.controller');
const { createContactValidation, updateContactValidation } = require('./utils/validations/contact.validation');
const userController = require('./src/controllers/user.controller');
const { createUserValidation, updateUserValidation } = require('./utils/validations/user.validation');

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/seven')
    .then(() => {
        const PORT = process.env.PORT || 5000;
        const app = express();
        app.use(cors());
        app.use(express.json());

        app.post('/contacts', createContactValidation, contactController.createContact);
        app.get('/contacts', contactController.getAllContacts);
        app.get('/contacts/:id', contactController.getContactById);
        app.put('/contacts/:id', updateContactValidation, contactController.updateContact);
        app.delete('/contacts/:id', contactController.deleteContact);

        // User routes
        app.post('/users', createUserValidation, userController.createUser);
        app.get('/users', userController.getAllUsers);
        app.get('/users/:id', userController.getUserById);
        app.put('/users/:id', updateUserValidation, userController.updateUser);
        app.delete('/users/:id', userController.deleteUser);

        app.listen(PORT, () => {
            const baseUrl = `http://localhost:${PORT}`;
            console.log(`Server is running on ${baseUrl}`);
        });
    }).catch((err) => {
        console.error('Database connection error:', err);
    });
