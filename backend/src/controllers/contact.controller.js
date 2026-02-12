const Contact = require('../models/contact');
const createContact = async (req, res) => {
  try {
    const { fullName, phone, email, addedBy, category } = req.body;
    const contactData = { fullName, phone, email, category };
    
    // Only add addedBy if it's provided and not empty
    if (addedBy && addedBy.trim() !== '') {
      contactData.addedBy = addedBy;
    }
    
    const contact = new Contact(contactData);
    await contact.save();
    
    // Populate addedBy before sending response
    await contact.populate('addedBy', 'firstName lastName category');
    
    res.status(201).json(contact);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find()
      .populate({ path: 'addedBy', select: 'firstName lastName category', strictPopulate: false })
      .sort({ createdAt: -1 });
    res.json(contacts);
  } catch (err) {
    console.error('Error fetching contacts:', err);
    res.status(500).json({ error: err.message });
  }
};
const getContactById = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id)
      .populate({ path: 'addedBy', select: 'firstName lastName category', strictPopulate: false });
    if (!contact) return res.status(404).json({ error: 'Contact not found' });
    res.json(contact);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
const updateContact = async (req, res) => {
  try {
    const updates = req.body;
    const contact = await Contact.findByIdAndUpdate(req.params.id, updates, { new: true })
      .populate({ path: 'addedBy', select: 'firstName lastName category', strictPopulate: false });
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