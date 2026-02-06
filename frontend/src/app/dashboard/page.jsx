'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useContacts } from '@/context/ContactsContext'
import styles from './page.module.css'

export default function Dashboard() {
  const router = useRouter()
  const { contacts, deleteContact } = useContacts()
  const [deleteModal, setDeleteModal] = useState({ show: false, id: null })

  const handleDelete = (id) => {
    setDeleteModal({ show: true, id })
  }

  const confirmDelete = () => {
    deleteContact(deleteModal.id)
    setDeleteModal({ show: false, id: null })
  }

  const cancelDelete = () => {
    setDeleteModal({ show: false, id: null })
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Dashboard</h1>
        <div className={styles.buttonGroup}>
          <button 
            className={`${styles.button} ${styles.primaryButton}`}
            onClick={() => router.push('/dashboard/add-contact')}
          >
            New Contact
          </button>
          <button 
            className={`${styles.button} ${styles.primaryButton}`}
            onClick={() => router.push('/dashboard/add-user')}
          >
            New User
          </button>
        </div>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Liste des contacts</h2>
        {contacts.length === 0 ? (
          <div className={styles.emptyState}>No contacts found. Add your first contact!</div>
        ) : (
          <table className={styles.table}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Full Name</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Add by</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {contacts.map((contact) => (
                <tr key={contact.id}>
                  <td>{contact.id}</td>
                  <td>{contact.fullName}</td>
                  <td>{contact.phone}</td>
                  <td>{contact.email}</td>
                  <td>{contact.addedBy}</td>
                  <td>
                    <button 
                      className={styles.actionButton}
                      onClick={() => router.push(`/dashboard/edit-contact/${contact.id}`)}
                    >
                      Edit
                    </button>
                    <span className={styles.separator}>|</span>
                    <button 
                      className={`${styles.actionButton} ${styles.deleteButton}`}
                      onClick={() => handleDelete(contact.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {deleteModal.show && (
        <div className={styles.modal} onClick={cancelDelete}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <h3 className={styles.modalTitle}>Do you really want to delete?</h3>
            <div className={styles.modalButtons}>
              <button 
                className={`${styles.modalButton} ${styles.noButton}`}
                onClick={cancelDelete}
              >
                No
              </button>
              <button 
                className={`${styles.modalButton} ${styles.yesButton}`}
                onClick={confirmDelete}
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
