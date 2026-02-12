'use client';

import Link from 'next/link';
import { useContacts } from '@/context/ContactContext';
import { useState } from 'react';

export default function Dashboard() {
  const { contacts, deleteContact, loading, error } = useContacts();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [contactToDelete, setContactToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const handleDeleteClick = (contact) => {
    setContactToDelete(contact);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (contactToDelete) {
      setDeleting(true);
      try {
        await deleteContact(contactToDelete._id);
        setShowDeleteModal(false);
        setContactToDelete(null);
      } catch (err) {
        console.error('Error deleting contact:', err);
      } finally {
        setDeleting(false);
      }
    }
  };

  const cancelDelete = () => {
    setShowDeleteModal(false);
    setContactToDelete(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-4xl font-bold text-teal-600">Dashboard</h1>
          <div className="flex gap-3">
            <Link 
              href="/dashboard/add-contact"
              className="rounded-lg bg-teal-500 px-6 py-3 font-semibold text-white shadow-md hover:shadow-lg hover:bg-teal-600 transition-all transform hover:scale-105"
            >
              + New Contact
            </Link>
            <Link 
              href="/dashboard/add-user"
              className="rounded-lg border-2 border-teal-500 bg-white px-6 py-3 font-semibold text-teal-600 hover:bg-teal-50 transition-all transform hover:scale-105"
            >
              + New User
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="bg-teal-500 p-6">
            <h2 className="text-2xl font-bold text-white">Liste des contacts</h2>
          </div>
          
          {error && (
            <div className="m-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
              {error}
            </div>
          )}

          {loading ? (
            <div className="p-8 text-center">
              <p className="text-gray-600">Loading contacts...</p>
            </div>
          ) : contacts.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-gray-600">No contacts found. Create your first contact!</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-teal-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">ID</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">Full Name</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">Phone</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">Email</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">Add by</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {contacts.map((contact, index) => {
                  // Debug: Log the addedBy field structure
                  if (index === 0) {
                    console.log('Sample contact addedBy:', contact.addedBy);
                    console.log('Type of addedBy:', typeof contact.addedBy);
                  }
                  
                  return (
                  <tr key={contact._id} className="hover:bg-blue-50 transition-colors">
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">{index + 1}</td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{contact.fullName}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">{contact.phone}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">{contact.email || 'N/A'}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      <span className="inline-block px-3 py-1 rounded-full bg-teal-100 text-teal-700 text-xs font-semibold">
                        {contact.addedBy?.firstName || contact.addedBy || 'No user'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <Link 
                        href={`/dashboard/edit-contact/${contact._id}`}
                        className="inline-block mr-3 px-4 py-1.5 rounded-lg bg-blue-100 text-blue-700 font-semibold hover:bg-blue-200 transition-colors"
                      >
                        Edit
                      </Link>
                      <button 
                        onClick={() => handleDeleteClick(contact)}
                        className="inline-block px-4 py-1.5 rounded-lg bg-red-100 text-red-700 font-semibold hover:bg-red-200 transition-colors"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          )}
        </div>
      </div>

      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl border border-gray-100 transform transition-all">
            <div className="text-center mb-6">
              <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Delete Contact?
              </h3>
              <p className="text-gray-600">This action cannot be undone.</p>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={cancelDelete}
                className="flex-1 px-6 py-3 rounded-lg border-2 border-gray-300 bg-white text-gray-700 font-semibold hover:bg-gray-50 transition-all"
              >
                Cancel
              </button>
              <button 
                onClick={confirmDelete}
                disabled={deleting}
                className="flex-1 px-6 py-3 rounded-lg bg-red-500 text-white font-semibold hover:bg-red-600 shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {deleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
