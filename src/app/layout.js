import { Inter } from 'next/font/google'
import './globals.css'
import Link from 'next/link'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'School Management System',
  description: 'A simple school management application',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <nav className="bg-blue-600 text-white p-4">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <Link href="/" className="text-xl font-bold">
              School Management
            </Link>
            <div className="space-x-4">
              <Link href="/addSchool" className="hover:text-blue-200">
                Add School
              </Link>
              <Link href="/showSchools" className="hover:text-blue-200">
                View Schools
              </Link>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  )
}
