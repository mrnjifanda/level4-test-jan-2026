"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { api } from '@/lib/api'

export default function Page() {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [category, setCategory] = useState('Admin')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await api.createUser({ firstName, lastName, category })
      router.push('/dashboard')
    } catch (err) {
      setError(err.message || 'Failed to create user')
    } finally { setLoading(false) }
  }

  return (
    <main className='min-h-screen px-6 flex items-center'>
      <div className='w-full max-w-2xl mx-auto border border-slate-700 bg-slate-950 rounded-xl shadow-sm p-8'>
        <h1 className="font-semibold text-3xl text-slate-100 text-center">Add User</h1>
        <p className="text-slate-400 text-center mt-1">Create a new user profile</p>
        <form onSubmit={handleSubmit} className='w-full flex flex-col gap-4 mt-6'>
          {error && <div className='text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2'>{error}</div>}
          <label className='text-sm text-slate-300'>First Name</label>
          <input value={firstName} onChange={(e) => setFirstName(e.target.value)} type='text' placeholder='First name' required className='border border-slate-700  outline-none py-2 px-3 -mt-2 rounded-md'/>
          <label className='text-sm text-slate-300'>Last Name</label>
          <input value={lastName} onChange={(e) => setLastName(e.target.value)} type='text' placeholder='Last name' required className='border border-slate-700 -mt-2 outline-none py-2 px-3 rounded-md'/>
          <label className='text-sm text-slate-300'>Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className='border border-slate-700 outline-none py-2 px-3 -mt-2 rounded-md bg-slate-950'>
            <option value='Admin'>Admin</option>
            <option value='Staff'>Staff</option>
            <option value='Manager'>Manager</option>
          </select>
          <div className='flex justify-end'>
            <button disabled={loading} className="px-5 py-2 rounded-lg bg-indigo-600 text-white font-medium shadow hover:bg-indigo-700 transition disabled:opacity-70">{loading ? 'Creating...' : 'Create'}</button>
          </div>
        </form>
      </div>
    </main>
  )
}
