import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">AI Revenue Recovery</h1>
        <p className="text-gray-500 mb-10">Choose where you&apos;d like to go</p>

        <div className="space-y-4">
          <Link
            href="/store"
            className="block bg-teal-600 hover:bg-teal-700 text-white py-3 rounded-lg font-semibold transition"
          >
            🛍️ Store
          </Link>
          <Link
            href="/dashboard"
            className="block bg-white border hover:bg-gray-100 text-gray-900 py-3 rounded-lg font-semibold transition"
          >
            📊 Dashboard
          </Link>
          <Link
            href="/login"
            className="block bg-white border hover:bg-gray-100 text-gray-900 py-3 rounded-lg font-semibold transition"
          >
            🔐 Login
          </Link>
        </div>
      </div>
    </div>
  );
}