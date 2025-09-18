import type { Route } from "./+types/home";
import { Header } from "~/components/Header";
import { Sidebar } from "~/components/Sidebar";
import { ArchiveItemCard } from "~/components/ArchiveItemCard";
import type { User } from "~/types";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Dashboard - Arsip" },
    { name: "description", content: "Archive dashboard" },
  ];
}

export default function Home() {
  // Mock data for demonstration
  const archiveItems = [
    {
      id: "1",
      title: "Project Documentation",
      description: "Technical documentation for the archive project",
      category: "document",
      tags: ["work", "documentation"],
      createdAt: "2023-05-15T10:30:00Z"
    },
    {
      id: "2",
      title: "Meeting Notes",
      description: "Notes from the weekly team meeting",
      category: "text",
      tags: ["meeting", "notes"],
      createdAt: "2023-05-10T14:15:00Z"
    },
    {
      id: "3",
      title: "Product Roadmap",
      description: "Q2 product roadmap and milestones",
      category: "document",
      tags: ["planning", "roadmap"],
      createdAt: "2023-05-05T09:45:00Z"
    }
  ];

  const handleEdit = (id: string) => {
    console.log("Edit archive item", id);
  };

  const handleDelete = (id: string) => {
    console.log("Delete archive item", id);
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
        <Sidebar activeSection="dashboard" />
        
        <main className="flex-1 md:ml-64">
          <div className="py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
              <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
              <div className="py-4">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {archiveItems.map((item) => (
                    <ArchiveItemCard
                      key={item.id}
                      id={item.id}
                      title={item.title}
                      description={item.description}
                      category={item.category}
                      tags={item.tags}
                      createdAt={item.createdAt}
                      onEdit={handleEdit}
                      onDelete={handleDelete}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
