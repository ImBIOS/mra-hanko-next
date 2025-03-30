"use client";

import Link from "next/link";
import { useState } from "react";
import { cn } from "../../lib/utils";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("general");

  return (
    <div className="flex min-h-screen flex-col p-24">
      <div className="max-w-5xl w-full space-y-8">
        <h1 className="text-3xl font-bold">Admin Settings</h1>

        {/* Tabs */}
        <div className="border-b border-gray-200">
          <ul className="flex flex-wrap -mb-px">
            {["general", "users", "security", "api"].map((tab) => (
              <li key={tab} className="mr-2">
                <button
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "inline-block p-4 border-b-2 rounded-t-lg",
                    activeTab === tab
                      ? "border-blue-600 text-blue-600"
                      : "border-transparent hover:text-gray-600 hover:border-gray-300"
                  )}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Content */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          {activeTab === "general" && (
            <div>
              <h2 className="text-xl font-semibold mb-4">General Settings</h2>
              <div className="space-y-4">
                <div>
                  <label className="block mb-2 text-sm font-medium">
                    Site Name
                  </label>
                  <input
                    type="text"
                    className="w-full p-2 border border-gray-300 rounded-md"
                    defaultValue="Multi-Role Auth Demo"
                  />
                </div>
                <div>
                  <label className="block mb-2 text-sm font-medium">
                    Description
                  </label>
                  <textarea
                    className="w-full p-2 border border-gray-300 rounded-md"
                    rows={3}
                    defaultValue="Demo site for Hanko authentication with Next.js"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === "users" && (
            <div>
              <h2 className="text-xl font-semibold mb-4">User Management</h2>
              <p className="mb-4">Configure user roles and permissions here.</p>
              <table className="min-w-full bg-white border border-gray-200">
                <thead>
                  <tr>
                    <th className="py-2 px-4 border-b border-gray-200 text-left">
                      User ID
                    </th>
                    <th className="py-2 px-4 border-b border-gray-200 text-left">
                      Role
                    </th>
                    <th className="py-2 px-4 border-b border-gray-200 text-left">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="py-2 px-4 border-b border-gray-200">
                      user-id-1
                    </td>
                    <td className="py-2 px-4 border-b border-gray-200">
                      admin
                    </td>
                    <td className="py-2 px-4 border-b border-gray-200">
                      <button className="text-blue-600 hover:underline">
                        Edit
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4 border-b border-gray-200">
                      user-id-2
                    </td>
                    <td className="py-2 px-4 border-b border-gray-200">user</td>
                    <td className="py-2 px-4 border-b border-gray-200">
                      <button className="text-blue-600 hover:underline">
                        Edit
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {activeTab === "security" && (
            <div>
              <h2 className="text-xl font-semibold mb-4">Security Settings</h2>
              <div className="space-y-4">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="2fa"
                    className="mr-2"
                    defaultChecked
                  />
                  <label htmlFor="2fa">Require 2FA for admin users</label>
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="passkeys"
                    className="mr-2"
                    defaultChecked
                  />
                  <label htmlFor="passkeys">
                    Enable passkey authentication
                  </label>
                </div>
                <div>
                  <label className="block mb-2 text-sm font-medium">
                    Session timeout (minutes)
                  </label>
                  <input
                    type="number"
                    className="w-40 p-2 border border-gray-300 rounded-md"
                    defaultValue="30"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === "api" && (
            <div>
              <h2 className="text-xl font-semibold mb-4">API Settings</h2>
              <div className="p-4 bg-gray-100 rounded mb-4">
                <p className="font-mono break-all">
                  NEXT_PUBLIC_HANKO_API_URL=
                  {process.env.NEXT_PUBLIC_HANKO_API_URL ||
                    "https://your-hanko-instance.com"}
                </p>
              </div>
              <p>Configure API endpoints and authentication settings.</p>
            </div>
          )}
        </div>

        <div className="flex space-x-4">
          <Link href="/admin" className="text-blue-600 hover:underline">
            Back to Admin
          </Link>
          <Link href="/dashboard" className="text-blue-600 hover:underline">
            Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
