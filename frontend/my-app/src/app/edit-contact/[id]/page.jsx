"use client"

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { api } from '@/lib/api'

export default function EditContactPage() {
  const params = useParams()
  const router = useRouter()
  const { id } = params

  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [addedBy, setAddedBy] = useState('')
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (id) {
      fetchContact()
      fetchUsers()
    }
  }, [id])

  const fetchUsers = async () => {
    try {
      const result = await api.getUsers()
      setUsers(result.data || [])
    } catch (err) {
      setError(err.message || 'Failed to load users')
    }
  }

  const fetchContact = async () => {
    try {
      setLoading(true)
      const result = await api.getContactById(id)
      const c = result.data
      setFullName(c.fullName || '')
      setPhone(c.phone || '')
      setEmail(c.email || '')
      setAddedBy(c.added_by || '')
      setError('')
    } catch (err) {
      setError(err.message || 'Failed to load contact')
    } finally { setLoading(false) }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      setSaving(true)
      await api.updateContact(id, { fullName, phone, email, added_by: addedBy })
      router.push('/dashboard')
    } catch (err) {
      setError(err.message || 'Failed to update contact')
    } finally { setSaving(false) }
  }

  if (loading) {
    return (
      <main className='min-h-screen bg-slate-50 px-6 flex items-center'>
        <div className='w-full max-w-2xl mx-auto bg-white border border-slate-200 rounded-xl shadow-sm p-8 text-slate-500'>
          Loading...
        </div>
      </main>
    )
  }

  return (
    <main className='min-h-screen px-6 flex items-center'>
      <div className='w-full max-w-2xl mx-auto bg-slate-950 border border-slate-700 rounded-xl shadow-sm p-8'>
        <h1 className="font-semibold text-3xl text-center">Edit Contact</h1>
        <p className="text-gray-500 text-center mt-1">Update contact details</p>
        <form onSubmit={handleSubmit} className='w-full flex flex-col gap-4 mt-6'>
          {error && <div className='text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2'>{error}</div>}
          <input value={fullName} onChange={(e) => setFullName(e.target.value)} type='text' placeholder='Full name' required className='border border-slate-700 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none py-2 px-3 rounded-md'/>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-3'>
            <input value={phone} onChange={(e) => setPhone(e.target.value)} type='tel' placeholder='Phone' required className='border border-slate-700 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none py-2 px-3 rounded-md'/>
            <input value={email} onChange={(e) => setEmail(e.target.value)} type='email' placeholder='Email' required className='border border-slate-700 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none py-2 px-3 rounded-md'/>
          </div>
          <select value={addedBy} onChange={(e) => setAddedBy(e.target.value)} required className='border border-slate-700 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none py-2 px-3 rounded-md bg-slate-950'>
            <option value='' disabled>Select user (Added by)</option>
            {users.map((u) => (
              <option key={u._id} value={u._id}>{u.firstName} {u.lastName}</option>
            ))}
          </select>
          <div className='flex justify-end'>
            <button disabled={saving} className="px-5 py-2 rounded-lg bg-indigo-600 text-white font-medium shadow hover:bg-indigo-700 transition disabled:opacity-70">{saving ? 'Saving...' : 'Save'}</button>
          </div>
        </form>
      </div>
    </main>
  )
}
