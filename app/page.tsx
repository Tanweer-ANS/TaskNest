"use client";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-gray-900 text-white flex flex-col">
      {/* Navbar */}
      <header className="flex items-center justify-between px-8 py-6 border-b border-gray-800">
        <h1 className="text-4xl font-bold text-indigo-400">
          TaskNest
        </h1>

        <div className="space-x-4">
          <button
            onClick={() => router.push("/login")}
            className="text-gray-300 hover:text-white"
          >
            Login
          </button>
          <button
            onClick={() => router.push("/register")}
            className="bg-indigo-600 px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            Get Started
          </button>
        </div>
      </header>

      {/* Hero Section */}
      {/* <section className="flex flex-1 flex-col items-center justify-center text-center px-6">
        <h2 className="text-4xl md:text-5xl font-bold leading-tight">
          Where every task belongs
        </h2>

        <p className="mt-4 max-w-2xl text-gray-400 text-lg">
          TaskNest helps you organize multiple types of todos in one
          clean, distraction-free dashboard — built for focus.
        </p>

        <div className="mt-8 flex gap-4">
          <button
            onClick={() => router.push("/register")}
            className="bg-indigo-600 px-6 py-3 rounded-lg text-lg hover:bg-indigo-700 transition"
          >
            Create Free Account
          </button>
          <button
            onClick={() => router.push("/login")}
            className="border border-gray-700 px-6 py-3 rounded-lg text-lg hover:bg-gray-800 transition"
          >
            Login
          </button>
        </div>
      </section> */}
      <section
        className="flex flex-1 flex-col items-center justify-center text-center px-6 relative overflow-hidden"
        style={{
          backgroundImage: "url('https://images.pexels.com/photos/3297/scrabble-resolutions.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Blur overlay */}
        <div className="absolute inset-0 backdrop-blur-md bg-black/70"></div>

        {/* Content wrapper with relative positioning */}
        <div className="relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Where every task belongs
          </h2>

          <p className="mt-4 max-w-2xl text-gray-400 text-lg">
            TaskNest helps you organize multiple types of todos in one
            clean, distraction-free dashboard — built for focus.
          </p>

          <div className="mt-8 flex gap-4">
            <button
              onClick={() => router.push("/register")}
              className="bg-indigo-600 px-6 py-3 rounded-lg text-lg hover:bg-indigo-700 transition"
            >
              Create Free Account
            </button>
            <button
              onClick={() => router.push("/login")}
              className="border border-gray-700 px-6 py-3 rounded-lg text-lg hover:bg-gray-800 transition"
            >
              Login
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-8 py-16 bg-gray-950">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
            <h3 className="text-xl font-semibold mb-2">
              🗂️ Multiple Todo Types
            </h3>
            <p className="text-gray-400">
              Work, personal, study, or custom categories — all
              organized in one dashboard.
            </p>
          </div>

          <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
            <h3 className="text-xl font-semibold mb-2">
              🌙 Dark Mode First
            </h3>
            <p className="text-gray-400">
              Designed for night owls and developers who prefer
              distraction-free dark UIs.
            </p>
          </div>

          <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
            <h3 className="text-xl font-semibold mb-2">
              ⚡ Fast & Secure
            </h3>
            <p className="text-gray-400">
              Built with Next.js, MongoDB, and JWT authentication for
              speed and security.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 text-gray-500 text-sm border-t border-gray-800">
        © {new Date().getFullYear()} TaskNest. Built with ❤️ using Next.js.
      </footer>
    </main>
  );
}
