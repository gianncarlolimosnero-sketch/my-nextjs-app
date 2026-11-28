import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-blue-100 flex flex-col items-center justify-center p-8">
      <div className="bg-white p-10 rounded-2xl shadow-lg text-center max-w-lg">
        <img
          src="/images.png.png"
          alt="Giann Limosnero profile"
          className="w-40 h-40 object-cover rounded-full mx-auto mb-6 border-4 border-indigo-100"
        />

        <h1 className="text-4xl font-bold text-blue-700 mb-4">
          Giann Limosnero
        </h1>

        <p className="text-gray-700 text-lg mb-6">
          Hello! My name is Giann Limosnero.
        </p>

        <p className="text-gray-500 mb-6">BSIT STUDENT</p>

        <Link
          href="/get-started"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition"
        >
          Get Started
        </Link>
      </div>

      <footer className="mt-8 text-gray-600">
        © 2026 My Next.js App | Created by Me
      </footer>
    </main>
  );
}
