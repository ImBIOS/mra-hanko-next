"use client";

import { Hanko } from "@teamhanko/hanko-elements";
import Link from "next/link";
import { useEffect, useState } from "react";
import HankoProfile from "../components/hanko-profile";

export default function ProfilePage() {
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    const hankoApiUrl = process.env.NEXT_PUBLIC_HANKO_API_URL || "";
    if (!hankoApiUrl) return;

    const hanko = new Hanko(hankoApiUrl);

    // Get current user email
    hanko.user
      .getCurrent()
      .then((user) => {
        if (user.email) {
          setEmail(user.email);
        }
      })
      .catch((err) => {
        console.error("Error fetching user:", err);
      });
  }, []);

  return (
    <div className="flex min-h-screen flex-col items-center p-24">
      <div className="w-full max-w-md space-y-8">
        <h1 className="text-3xl font-bold text-center">Profile</h1>

        {email && (
          <div className="mb-6 p-4 bg-blue-50 rounded-lg text-center">
            <p>
              Logged in as: <strong>{email}</strong>
            </p>
          </div>
        )}

        <div className="bg-white p-6 rounded-lg shadow-md">
          <HankoProfile />
        </div>

        <div className="flex justify-center space-x-4 mt-6">
          <Link href="/dashboard" className="text-blue-600 hover:underline">
            Dashboard
          </Link>
          <Link href="/" className="text-blue-600 hover:underline">
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}
