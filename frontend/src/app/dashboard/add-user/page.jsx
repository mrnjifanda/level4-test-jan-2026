'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import styles from '../add-contact/page.module.css'

export default function AddUser() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    category: ''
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
    // In a real app, you would save this to a backend/database
    console.log('New user:', formData)
    router.push('/dashboard')
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Add User</h1>
      
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.formGroup}>
          <label className={styles.label} htmlFor="firstName">First name</label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            className={styles.input}
            value={formData.firstName}
            onChange={handleChange}
            placeholder="Your first name"
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label} htmlFor="lastName">Last name</label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            className={styles.input}
            value={formData.lastName}
            onChange={handleChange}
            placeholder="Your last name"
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label} htmlFor="category">Category</label>
          <select
            id="category"
            name="category"
            className={styles.select}
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Category</option>
            <option value="Admin">Admin</option>
            <option value="Manager">Manager</option>
            <option value="User">User</option>
            <option value="Guest">Guest</option>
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
