import './globals.css'
import { ReactNode } from 'react'

export const metadata = {
  title: 'Professional Next.js 15 Website',
  description: 'A simple site with home, about, and contact pages',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans bg-gray-100 text-gray-900">
        <header className="bg-white shadow p-4">
          <nav className="flex gap-4">
            <a href="/" className="hover:underline">Home</a>
            <a href="/about" className="hover:underline">About</a>
            <a href="/contact" className="hover:underline">Contact</a>
          </nav>
        </header>
        <main className="p-8">
          {children}
        </main>
      </body>
    </html>
  )
}
