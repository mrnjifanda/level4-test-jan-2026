'use client'
import { createContext, useContext, useState } from 'react'

const ContactsContext = createContext()

export function ContactsProvider({ children }) {
  const [contacts, setContacts] = useState([
    {
      id: 1,
      fullName: 'John Doe',
      phone: '670000000',
      email: 'contact@gmail.co',
      addedBy: 'Eric'
    },
    {
      id: 2,
      fullName: 'John Doe',
      phone: '670000000',
      email: 'contact@gmail.co',
      addedBy: 'Eric'
    },
    {
      id: 3,
      fullName: 'John Doe',
      phone: '670000000',
      email: 'contact@gmail.co',
      addedBy: 'Eric'
    },
    {
      id: 4,
      fullName: 'John Doe',
      phone: '670000000',
      email: 'contact@gmail.co',
      addedBy: 'Eric'
    },
    {
      id: 5,
      fullName: 'John Doe',
      phone: '670000000',
      email: 'contact@gmail.co',
      addedBy: 'Eric'
    }
  ])

  const addContact = (contact) => {
    const newContact = {
      ...contact,
      id: contacts.length > 0 ? Math.max(...contacts.map(c => c.id)) + 1 : 1
    }
    setContacts([...contacts, newContact])
  }

  const updateContact = (id, updatedContact) => {
    setContacts(contacts.map(contact => 
      contact.id === parseInt(id) ? { ...contact, ...updatedContact } : contact
    ))
  }

  const deleteContact = (id) => {
    setContacts(contacts.filter(contact => contact.id !== id))
  }

  const getContact = (id) => {
    return contacts.find(contact => contact.id === parseInt(id))
  }

  return (
    <ContactsContext.Provider value={{ 
      contacts, 
      addContact, 
      updateContact, 
      deleteContact,
      getContact
    }}>
      {children}
    </ContactsContext.Provider>
  )
}

export function useContacts() {
  const context = useContext(ContactsContext)
  if (!context) {
    throw new Error('useContacts must be used within ContactsProvider')
  }
  return context
}
