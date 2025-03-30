"use client";

import { Hanko } from "@teamhanko/hanko-elements";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function AdminPage() {
  const [userId, setUserId] = useState<string | null>(null);
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    const hankoApiUrl = process.env.NEXT_PUBLIC_HANKO_API_URL || "";
    if (!hankoApiUrl) return;

    const hanko = new Hanko(hankoApiUrl);

    // Get current user info
    hanko.user
      .getCurrent()
      .then((user) => {
        if (user.id) {
          setUserId(user.id);
        }
        if (user.email) {
          setEmail(user.email);
        }
      })
      .catch((err) => {
        console.error("Error fetching user:", err);
      });
  }, []);

  return (
    <div className="flex min-h-screen flex-col p-24">
      <div className="max-w-5xl w-full space-y-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <p className="mb-4">Welcome to the admin dashboard!</p>
          {userId && (
            <div className="space-y-2 mb-4">
              <p>
                <strong>Admin ID:</strong> {userId}
              </p>
              <p>
                <strong>Email:</strong> {email}
              </p>
            </div>
          )}
          <div className="mt-6 p-4 bg-gray-100 rounded">
            <h2 className="text-xl font-semibold mb-2">Admin Actions</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Manage Users</li>
              <li>System Settings</li>
              <li>View Reports</li>
            </ul>
          </div>
          <div className="space-y-2 mt-6">
            <Link
              href="/dashboard"
              className="text-blue-600 hover:underline block"
            >
              User Dashboard
            </Link>
            <Link
              href="/settings"
              className="text-blue-600 hover:underline block"
            >
              Settings
            </Link>
            <Link href="/" className="text-blue-600 hover:underline block">
              Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
