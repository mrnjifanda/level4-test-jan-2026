const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:5000'

export const api = {
  // Contacts
  getContacts: async () => {
    const res = await fetch(`${API_BASE}/contacts`)
    if (!res.ok) throw new Error('Failed to fetch contacts')
    return res.json()
  },

  getContactById: async (id) => {
    const res = await fetch(`${API_BASE}/contacts/${id}`)
    if (!res.ok) throw new Error('Failed to fetch contact')
    return res.json()
  },

  createContact: async (data) => {
    const res = await fetch(`${API_BASE}/contacts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
    if (!res.ok) throw new Error('Failed to create contact')
    return res.json()
  },

  updateContact: async (id, data) => {
    const res = await fetch(`${API_BASE}/contacts/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
    if (!res.ok) throw new Error('Failed to update contact')
    return res.json()
  },

  deleteContact: async (id) => {
    const res = await fetch(`${API_BASE}/contacts/${id}`, {
      method: 'DELETE'
    })
    if (!res.ok) throw new Error('Failed to delete contact')
    return res.json()
  },

  // Users
  getUsers: async () => {
    const res = await fetch(`${API_BASE}/users`)
    if (!res.ok) throw new Error('Failed to fetch users')
    return res.json()
  },

  createUser: async (data) => {
    const res = await fetch(`${API_BASE}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}))
      throw new Error(errorData.message || `Failed to create user: ${res.status}`)
    }
    return res.json()
  }
}
