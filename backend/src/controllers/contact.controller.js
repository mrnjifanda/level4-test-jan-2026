const Contact = require('../models/contact');
const createContact = async (req, res) => {
  try {
    const { fullName, phone, email, addedBy, category } = req.body;
    const contact = new Contact({ fullName, phone, email, addedBy, category });
    await contact.save();
    res.status(201).json({
            message: "Contact added successfully !!!"
        });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
const getContactById = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) return res.status(404).json({ error: 'Contact not found' });
    res.json(contact);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
const updateContact = async (req, res) => {
  try {
    const updates = req.body;
    const contact = await Contact.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!contact) return res.status(404).json({ error: 'Contact not found' });
    res.json(contact);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
const deleteContact = async (req, res) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);
    if (!contact) return res.status(404).json({ error: 'Contact not found' });
    res.json({ message: 'Contact deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { createContact, getContacts, getContactById, updateContact, deleteContact
};