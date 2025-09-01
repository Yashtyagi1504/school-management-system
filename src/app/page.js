import Image from "next/image";
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <Image
            className="mx-auto mb-8"
            src="/next.svg"
            alt="Next.js Logo"
            width={180}
            height={37}
            priority
          />
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            School Management System
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Manage school information efficiently with our easy-to-use platform. 
            Add new schools and browse existing ones with a clean, responsive interface.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Link href="/addSchool" className="block">
            <div className="bg-white rounded-lg p-8 shadow-lg hover:shadow-xl transition-shadow">
              <h2 className="text-2xl font-semibold mb-4 text-gray-800">
                Add New School
              </h2>
              <p className="text-gray-600 mb-4">
                Simple forms to add and manage school information
              </p>
              <div className="text-blue-600 font-medium">Get Started →</div>
            </div>
          </Link>

          <Link href="/showSchools" className="block">
            <div className="bg-white rounded-lg p-8 shadow-lg hover:shadow-xl transition-shadow">
              <h2 className="text-2xl font-semibold mb-4 text-gray-800">
                View Schools
              </h2>
              <p className="text-gray-600 mb-4">
                Clean interface to view and search through schools
              </p>
              <div className="text-blue-600 font-medium">Browse Schools →</div>
            </div>
          </Link>
        </div>
      </div>
    </main>
  );
}
