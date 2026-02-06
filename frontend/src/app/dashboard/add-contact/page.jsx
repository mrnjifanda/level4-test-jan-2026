'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useContacts } from '@/context/ContactsContext'
import styles from './page.module.css'

export default function AddContact() {
  const router = useRouter()
  const { addContact } = useContacts()
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    addedBy: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    addContact(formData)
    router.push('/dashboard')
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Add Contact</h1>
      
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.formGroup}>
          <label className={styles.label} htmlFor="fullName">Full name</label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            className={styles.input}
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Full name"
            required
          />
        </div>

        <div className={styles.row}>
          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="phone">Phone</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              className={styles.input}
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone"
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              className={styles.input}
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              required
            />
          </div>
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label} htmlFor="addedBy">Added by</label>
          <select
            id="addedBy"
            name="addedBy"
            className={styles.select}
            value={formData.addedBy}
            onChange={handleChange}
            required
          >
            <option value="">Select user</option>
            <option value="Eric">Eric</option>
            <option value="John">John</option>
            <option value="Sarah">Sarah</option>
            <option value="Mike">Mike</option>
          </select>
        </div>

        <div className={styles.buttonGroup}>
          <button
            type="button"
            className={`${styles.button} ${styles.cancelButton}`}
            onClick={() => router.push('/dashboard')}
          >
            Cancel
          </button>
          <button
            type="submit"
            className={`${styles.button} ${styles.submitButton}`}
          >
            Create
          </button>
        </div>
      </form>
    </div>
  )
}
