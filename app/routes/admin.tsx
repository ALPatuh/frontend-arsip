// Admin page

import type { Route } from "./+types/admin";
import { Header } from "~/components/Header";
import { Sidebar } from "~/components/Sidebar";
import { useState } from "react";
import type { User } from "~/types";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Admin Panel - Arsip" },
    { name: "description", content: "Admin panel for managing archives and users" },
  ];
}

export default function Admin() {
  // Mock data for demonstration
  const [users] = useState([
    { id: "1", name: "John Doe", email: "john.doe@example.com", role: "admin" as const },
    { id: "2", name: "Jane Smith", email: "jane.smith@example.com", role: "user" as const },
    { id: "3", name: "Bob Johnson", email: "bob.johnson@example.com", role: "user" as const }
  ]);

  const [archives] = useState([
    { id: "1", title: "Project Documentation", owner: "John Doe", category: "document", createdAt: "2023-05-15" },
    { id: "2", title: "Meeting Notes", owner: "Jane Smith", category: "text", createdAt: "2023-05-10" },
    { id: "3", title: "Product Roadmap", owner: "John Doe", category: "document", createdAt: "2023-05-05" }
  ]);

  const handleLogout = () => {
    console.log("Logout");
  };

  const handleChangeRole = (userId: string, newRole: string) => {
    console.log(`Change user ${userId} role to ${newRole}`);
  };

  const handleDeleteUser = (userId: string) => {
    console.log(`Delete user ${userId}`);
  };

  const handleDeleteArchive = (archiveId: string) => {
    console.log(`Delete archive ${archiveId}`);
  };

  // Create a proper user object with all required fields
  const mockUser: User = {
    id: "mock-admin-id",
    email: "admin@example.com",
    name: "Admin User",
    role: "admin",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={mockUser} onLogout={handleLogout} />
      
      <div className="md:flex">
        <Sidebar activeSection="admin" />
        
        <main className="flex-1 md:ml-64">
          <div className="py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
              <h1 className="text-2xl font-semibold text-gray-900">Admin Panel</h1>
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
              <div className="py-4 space-y-8">
                {/* Users Section */}
                <div className="bg-white shadow overflow-hidden sm:rounded-md">
                  <div className="px-4 py-5 border-b border-gray-200 sm:px-6">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">Users</h3>
                  </div>
                  <ul className="divide-y divide-gray-200">
                    {users.map((user) => (
                      <li key={user.id}>
                        <div className="px-4 py-4 flex items-center justify-between sm:px-6">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-10 w-10">
                              <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center">
                                <span className="text-indigo-800 font-medium">
                                  {user.name.charAt(0)}
                                </span>
                              </div>
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">{user.name}</div>
                              <div className="text-sm text-gray-500">{user.email}</div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-4">
                            <select
                              value={user.role}
                              onChange={(e) => handleChangeRole(user.id, e.target.value)}
                              className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                            >
                              <option value="user">User</option>
                              <option value="admin">Admin</option>
                            </select>
                            <button
                              onClick={() => handleDeleteUser(user.id)}
                              className="text-red-600 hover:text-red-900"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Archives Section */}
                <div className="bg-white shadow overflow-hidden sm:rounded-md">
                  <div className="px-4 py-5 border-b border-gray-200 sm:px-6">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">All Archives</h3>
                  </div>
                  <ul className="divide-y divide-gray-200">
                    {archives.map((archive) => (
                      <li key={archive.id}>
                        <div className="px-4 py-4 flex items-center justify-between sm:px-6">
                          <div className="flex items-center">
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">{archive.title}</div>
                              <div className="text-sm text-gray-500">
                                Owner: {archive.owner} • Created: {archive.createdAt}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-4">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                              {archive.category}
                            </span>
                            <button
                              onClick={() => handleDeleteArchive(archive.id)}
                              className="text-red-600 hover:text-red-900"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}