"use client";

import { Hanko } from "@teamhanko/hanko-elements";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function DashboardPage() {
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
        <h1 className="text-3xl font-bold">User Dashboard</h1>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <p className="mb-4">Welcome to your dashboard!</p>
          {userId && (
            <div className="space-y-2 mb-4">
              <p>
                <strong>User ID:</strong> {userId}
              </p>
              <p>
                <strong>Email:</strong> {email}
              </p>
            </div>
          )}
          <div className="space-y-2">
            <Link
              href="/profile"
              className="text-blue-600 hover:underline block"
            >
              Go to Profile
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
