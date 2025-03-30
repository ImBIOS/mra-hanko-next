import Link from "next/link";

export default function UnauthorizedPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md text-center">
        <h1 className="text-3xl font-bold text-red-600">Access Denied</h1>
        <div className="p-4 bg-red-50 rounded-lg">
          <p className="text-gray-700">
            You don&apos;t have permission to access this page.
          </p>
        </div>
        <div className="pt-4">
          <Link
            href="/dashboard"
            className="text-blue-600 hover:underline mx-3"
          >
            Dashboard
          </Link>
          <Link href="/" className="text-blue-600 hover:underline mx-3">
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}
