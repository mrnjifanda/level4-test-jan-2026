const Contact = require('../../models/Contact');

const createContact = async (req, res) => {
    try {
        // 1. Get data from body
        const data = req.body;
        const email = data.email.toLowerCase();
        const find = await Contact.findOne({ email });
        if(find){
            return  res.status(404).json({message: 'Email already exists'});
        }

        const phone = data.phone;
        const search = await Contact.findOne({ phone });
        if(search){
            return  res.status(404).json({message: 'Phone already exists'});
        }

        // added_by is required (who created the contact)
        if (!data.added_by) {
            return res.status(400).json({
                message: 'added_by is required'
            });
        }

        // 2. Create contact in database
        const newContact = new Contact({
            fullName: data.fullName,
            phone: data.phone,
            email: data.email
            ,
            added_by: data.added_by
        });

        const savedContact = await newContact.save();

        // 3. Return success response
        res.status(201).json({
            message: 'Contact created successfully',
            data: savedContact
        });
    } catch (error) {
        console.error('Error:', error);
        return res.status(500).json({
            message: 'Internal server error. Please try again later.'
        });
    }
};

const getAllContacts = async (req, res) => {
    try {
        // 1. Get all contacts from database
        const contacts = await Contact.find();

        // 2. Return success response
        return res.status(200).json({
            message: 'Contacts fetched successfully',
            data: contacts
        });
    } catch (error) {
        console.error('Error:', error);
        return res.status(500).json({
            message: 'Internal server error. Please try again later.'
        });
    }
};

const getContactById = async (req, res) => {
    try {
        // 1. Get contact ID from params
        const id = req.params.id;

        // 2. Find contact in database
        const contact = await Contact.findById(id);

        // 3. Verify if contact exists
        if (!contact) {
            return res.status(404).json({
                message: 'Contact not found'
            });
        }

        // 4. Return success response
        return res.status(200).json({
            message: 'Contact fetched successfully',
            data: contact
        });
    } catch (error) {
        console.error('Error:', error);
        return res.status(500).json({
            message: 'Internal server error. Please try again later.'
        });
    }
};

const updateContact = async (req, res) => {
    try {
        // 1. Get contact ID from params
        const id = req.params.id;

        // 2. Get data from body
        const data = req.body;

        // 3. Find and update contact in database
        const updatedContact = await Contact.findByIdAndUpdate(
            id,
            data,
            { new: true }
        );

        // 4. Verify if contact exists
        if (!updatedContact) {
            return res.status(404).json({
                message: 'Contact not found'
            });
        }

        // 5. Return success response
        return res.status(200).json({
            message: 'Contact updated successfully',
            data: updatedContact
        });
    } catch (error) {
        console.error('Error:', error);
        return res.status(500).json({
            message: 'Internal server error. Please try again later.'
        });
    }
};

const deleteContact = async (req, res) => {
    try {
        // 1. Get contact ID from params
        const id = req.params.id;

        // 2. Delete contact from database
        const deletedContact = await Contact.findByIdAndDelete(id);

        // 3. Verify if contact exists
        if (!deletedContact) {
            return res.status(404).json({
                message: 'Contact not found'
            });
        }

        // 4. Return success response
        return res.status(200).json({
            message: 'Contact deleted successfully',
            data: deletedContact
        });
    } catch (error) {
        console.error('Error:', error);
        return res.status(500).json({
            message: 'Internal server error. Please try again later.'
        });
    }
};

module.exports = { createContact, getAllContacts, getContactById, updateContact, deleteContact };

