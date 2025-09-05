'use client'
import { useState, useEffect } from 'react'
import NavBar from './NavBar'
import TopNav from './TopNav'

export default function NavWrapper({ children }) {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    if (dark) document.documentElement.classList.add('dark')
    else document.documentElement.classList.remove('dark')
  }, [dark])

  return (
    <> <TopNav/>
      <NavBar dark={dark} onToggleDark={() => setDark(!dark)} />
      <main className="p-4 md:p-6 lg:p-8 max-w-[1400px] mx-auto">{children}</main>
    </>
  )
}
