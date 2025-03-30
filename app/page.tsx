import Link from "next/link";
import Header from "./components/header";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex min-h-screen flex-col items-center justify-center p-24">
        <div className="z-10 max-w-5xl w-full items-center justify-center font-mono text-sm lg:flex">
          <h1 className="text-4xl font-bold mb-8 text-center">
            Multi-Role Authentication with Hanko
          </h1>
        </div>

        <div className="bg-white dark:bg-gray-900 dark:text-white p-8 rounded-lg shadow-md max-w-2xl w-full">
          <p className="mb-6 text-lg text-center">
            Welcome to our demo application showcasing Next.js, Hanko, and
            role-based authentication!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
            <Link
              href="/login"
              className="bg-blue-600 text-white py-3 px-6 rounded-md text-center hover:bg-blue-700 transition"
            >
              Login
            </Link>
            <Link
              href="/dashboard"
              className="bg-green-600 text-white py-3 px-6 rounded-md text-center hover:bg-green-700 transition"
            >
              Dashboard
            </Link>
            <Link
              href="/admin"
              className="bg-purple-600 text-white py-3 px-6 rounded-md text-center hover:bg-purple-700 transition"
            >
              Admin Panel
            </Link>
            <Link
              href="/profile"
              className="bg-gray-600 text-white py-3 px-6 rounded-md text-center hover:bg-gray-700 transition"
            >
              Profile
            </Link>
          </div>

          <div className="mt-8 p-4 bg-gray-100 dark:bg-gray-800 rounded-md">
            <h2 className="text-xl font-semibold mb-2">Test Users:</h2>
            <ul className="list-disc pl-5">
              <li>
                <strong>Admin:</strong> User ID: user-id-1
              </li>
              <li>
                <strong>Regular User:</strong> User ID: user-id-2
              </li>
              <li>
                <strong>New Users:</strong> Default role is &quot;user&quot;
              </li>
            </ul>
          </div>
        </div>
      </main>
    </>
  );
}
