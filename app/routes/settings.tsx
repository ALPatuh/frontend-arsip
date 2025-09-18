// Settings page

import type { Route } from "./+types/settings";
import { Header } from "~/components/Header";
import { Sidebar } from "~/components/Sidebar";
import { useState } from "react";
import type { User } from "~/types";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Profile Settings - Arsip" },
    { name: "description", content: "Manage your profile settings" },
  ];
}

export default function Settings() {
  const [name, setName] = useState("John Doe");
  const [email, setEmail] = useState("john.doe@example.com");
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setSuccess(false);
    
    try {
      // TODO: Implement actual profile update logic
      setTimeout(() => {
        setIsLoading(false);
        setSuccess(true);
      }, 1000);
    } catch (err) {
      setIsLoading(false);
      setError("Failed to update profile");
    }
  };

  const handleLogout = () => {
    console.log("Logout");
  };

  // Create a proper user object with all required fields
  const mockUser: User = {
    id: "mock-user-id",
    email: "user@example.com",
    name: "John Doe",
    role: "user",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={mockUser} onLogout={handleLogout} />
      
      <div className="md:flex">
        <Sidebar activeSection="settings" />
        
        <main className="flex-1 md:ml-64">
          <div className="py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
              <h1 className="text-2xl font-semibold text-gray-900">Profile Settings</h1>
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
              <div className="py-4">
                <div className="bg-white shadow sm:rounded-lg">
                  <div className="px-4 py-5 sm:p-6">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">Profile Information</h3>
                    <div className="mt-5">
                      {error && (
                        <div className="rounded-md bg-red-50 p-4 mb-4">
                          <div className="text-sm text-red-700">
                            {error}
                          </div>
                        </div>
                      )}
                      {success && (
                        <div className="rounded-md bg-green-50 p-4 mb-4">
                          <div className="text-sm text-green-700">
                            Profile updated successfully!
                          </div>
                        </div>
                      )}
                      <form className="space-y-6" onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                          <div className="sm:col-span-3">
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                              Name
                            </label>
                            <div className="mt-1">
                              <input
                                type="text"
                                name="name"
                                id="name"
                                className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                              />
                            </div>
                          </div>

                          <div className="sm:col-span-4">
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                              Email address
                            </label>
                            <div className="mt-1">
                              <input
                                id="email"
                                name="email"
                                type="email"
                                className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                              />
                            </div>
                          </div>
                        </div>

                        <div className="flex justify-end">
                          <button
                            type="submit"
                            disabled={isLoading}
                            className="ml-3 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                          >
                            {isLoading ? 'Saving...' : 'Save'}
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}