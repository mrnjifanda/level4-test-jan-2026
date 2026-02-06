'use client'
import { useRouter } from 'next/navigation'
import styles from './page.module.css'

export default function Home() {
  const router = useRouter()

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.logo}>
          <span className={styles.logoIcon}>7</span>
          <div style={{ fontSize: '14px', color: '#4fd1c5', fontWeight: 'normal' }}>
            Advanced<br/>Academy
          </div>
        </div>
        <h1 className={styles.title}>Welcome to Seven Contacts !</h1>
        <p className={styles.subtitle}>By Seven Advanced Academy Students</p>
        <button 
          className={styles.button}
          onClick={() => router.push('/dashboard')}
        >
          View Dashboard
        </button>
      </div>
    </div>
  )
}
