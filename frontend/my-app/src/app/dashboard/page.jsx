'use client'

import React, { useEffect, useState } from 'react'
import Link from "next/link";
import { api } from '@/lib/api'

export default function Dashboard() {
  const [contacts, setContacts] = useState([])
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      const [contactsResult, usersResult] = await Promise.all([
        api.getContacts(),
        api.getUsers()
      ])
      setContacts(contactsResult.data || [])
      setUsers(usersResult.data || [])
      setError('')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const getUserName = (userId) => {
    const user = users.find((u) => u._id === userId)
    return user ? `${user.firstName} ${user.lastName}` : userId
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this contact?')) return
    try {
      await api.deleteContact(id)
      fetchData()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <main className='min-h-screen bg-black px-6 text-slate-100'>
      <div className='max-w-6xl mx-auto py-10'>
        <div className='flex flex-col md:flex-row md:items-center md:justify-between gap-4'>
          <div>
            <h1 className="font-semibold text-4xl text-slate-100">Dashboard</h1>
            <p className="text-gray-400 mt-1">Manage your contacts and users</p>
          </div>
          <div className='flex gap-3'>
            <Link href='/new-contact' className="px-4 py-2 rounded-lg bg-indigo-500 text-white font-medium shadow hover:bg-indigo-400 transition">New Contact</Link>
            <Link href='/new-user' className="px-4 py-2 rounded-lg border border-slate-700 text-slate-200 font-medium hover:bg-slate-900 transition">New User</Link>
          </div>
        </div>

        {error && <div className='text-red-300 mt-4 bg-red-950/40 border border-red-900 rounded-lg px-4 py-2'>{error}</div>}

        <div className='mt-8 bg-transparent border border-slate-800 rounded-xl p-6'>
          <div className='flex items-center justify-between'>
            <label className="font-semibold text-2xl text-slate-100">List of Contacts</label>
            <span className="text-sm">{contacts.length} total</span>
          </div>

          {loading ? <p className='mt-4 text-slate-400'>Loading...</p> : null}
          {!loading && contacts.length === 0 && <p className='mt-4 text-slate-400'>No contacts yet.</p>}

          {!loading && contacts.length > 0 && (
            <div className='mt-4 overflow-x-auto'>
              <table className='w-full border-collapse'>
                <thead className='bg-slate-900'>
                  <tr>
                    <th className='border border-slate-800 px-4 py-3 text-left text-sm text-slate-200'>Full Name</th>
                    <th className='border border-slate-800 px-4 py-3 text-left text-sm text-slate-200'>Phone</th>
                    <th className='border border-slate-800 px-4 py-3 text-left text-sm text-slate-200'>Email</th>
                    <th className='border border-slate-800 px-4 py-3 text-left text-sm text-slate-200'>Added By</th>
                    <th className='border border-slate-800 px-4 py-3 text-center text-sm text-slate-200'>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {contacts.map((contact, idx) => (
                    <tr key={contact._id} className={idx % 2 === 0 ? 'bg-black' : 'bg-slate-950'}>
                      <td className='border border-slate-800 px-4 py-3 text-sm text-slate-100'>{contact.fullName}</td>
                      <td className='border border-slate-800 px-4 py-3 text-sm text-slate-300'>{contact.phone}</td>
                      <td className='border border-slate-800 px-4 py-3 text-sm text-slate-300'>{contact.email}</td>
                      <td className='border border-slate-800 px-4 py-3 text-sm text-slate-300'>{getUserName(contact.added_by)}</td>
                      <td className='border border-slate-800 px-4 py-3 text-center'>
                        <div className='flex gap-2 justify-center'>
                          <Link href={`/edit-contact/${contact._id}`} className='px-3 py-1 text-sm rounded-md bg-indigo-500 text-white hover:bg-indigo-400 transition'>Edit</Link>
                          <button onClick={() => handleDelete(contact._id)} className='px-3 py-1 text-sm rounded-md border border-red-800 text-red-300 hover:bg-red-900/40 transition cursor-pointer'>Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
