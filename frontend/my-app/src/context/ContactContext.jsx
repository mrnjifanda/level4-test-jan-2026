'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { contactService } from '@/services/contactService';

const ContactContext = createContext();

export function ContactProvider({ children }) {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch contacts on mount
  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await contactService.getAllContacts();
      setContacts(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch contacts');
      console.error('Error fetching contacts:', err);
    } finally {
      setLoading(false);
    }
  };

  const addContact = async (contact) => {
    try {
      const newContact = await contactService.createContact(contact);
      setContacts([...contacts, newContact]);
      return newContact;
    } catch (err) {
      setError(err.message || 'Failed to add contact');
      console.error('Error adding contact:', err);
      throw err;
    }
  };

  const updateContact = async (id, updatedContact) => {
    try {
      const updated = await contactService.updateContact(id, updatedContact);
      setContacts(contacts.map(contact => 
        contact._id === id ? updated : contact
      ));
      return updated;
    } catch (err) {
      setError(err.message || 'Failed to update contact');
      console.error('Error updating contact:', err);
      throw err;
    }
  };

  const deleteContact = async (id) => {
    try {
      await contactService.deleteContact(id);
      setContacts(contacts.filter(contact => contact._id !== id));
    } catch (err) {
      setError(err.message || 'Failed to delete contact');
      console.error('Error deleting contact:', err);
      throw err;
    }
  };

  const getContactById = async (id) => {
    try {
      // First check local state
      const localContact = contacts.find(contact => contact._id === id);
      if (localContact) return localContact;
      
      // If not in local state, fetch from API
      const contact = await contactService.getContactById(id);
      return contact;
    } catch (err) {
      console.error('Error getting contact:', err);
      throw err;
    }
  };

  return (
    <ContactContext.Provider value={{ 
      contacts, 
      loading, 
      error, 
      addContact, 
      updateContact, 
      deleteContact, 
      getContactById,
      fetchContacts 
    }}>
      {children}
    </ContactContext.Provider>
  );
}

export function useContacts() {
  const context = useContext(ContactContext);
  if (!context) {
    throw new Error('useContacts must be used within a ContactProvider');
  }
  return context;
}
