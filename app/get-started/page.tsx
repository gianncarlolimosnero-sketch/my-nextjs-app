import Link from "next/link";

export default function GetStarted() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-blue-100 flex items-center justify-center p-8">
      <div className="bg-white max-w-lg w-full p-10 rounded-2xl shadow-lg text-center">
        <h1 className="text-4xl font-bold text-blue-700 mb-6">Welcome!</h1>

        <p className="text-gray-700 text-lg mb-4">
          Hello! Welcome to my personal website.
        </p>

        <p className="text-gray-500 mb-8">
          I am Giann Limosnero, a BSIT Student. Thank you for visiting my
          portfolio!
        </p>

        <div className="bg-blue-50 p-5 rounded-xl mb-6">
          <h2 className="text-xl font-bold text-blue-700 mb-2">About Me</h2>
          <p className="text-gray-600">
            I am passionate about technology, programming, and learning web
            development.
          </p>
        </div>

        <Link
          href="/"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
