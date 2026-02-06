import './globals.css'
import { ContactsProvider } from '@/context/ContactsContext'

export const metadata = {
  title: 'Seven Contacts',
  description: 'Contact Management System by Seven Advanced Academy Students',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ContactsProvider>
          {children}
        </ContactsProvider>
      </body>
    </html>
  )
}
