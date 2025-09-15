// Archives page

import type { Route } from "./+types/archives";
import { Header } from "~/components/Header";
import { Sidebar } from "~/components/Sidebar";
import { SearchBar } from "~/components/SearchBar";
import { FilterPanel } from "~/components/FilterPanel";
import { ArchiveItemCard } from "~/components/ArchiveItemCard";
import { useAuth } from "~/contexts/AuthContext";
import { useArchives } from "~/services/useArchives";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "My Archives - Arsip" },
    { name: "description", content: "Manage your archive items" },
  ];
}

export default function Archives() {
  const { user, logout } = useAuth();
  const {
    archives,
    loading,
    error,
    deleteArchive,
    searchArchives
  } = useArchives();

  const handleSearch = (query: string) => {
    if (query.trim()) {
      searchArchives(query);
    } else {
      // Refetch all archives if search is cleared
      searchArchives('');
    }
  };

  const handleFilter = (filters: any) => {
    console.log("Filters applied:", filters);
    // TODO: Implement filter functionality
  };

  const handleEdit = (id: string) => {
    console.log("Edit archive item", id);
    // TODO: Implement edit functionality
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteArchive(id);
    } catch (err) {
      console.error("Failed to delete archive:", err);
    }
  };

  const handleLogout = () => {
    logout();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading archives...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-xl font-medium">Error</div>
          <p className="mt-2 text-gray-600">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={user} onLogout={handleLogout} />
      
      <div className="md:flex">
        <Sidebar activeSection="archives" />
        
        <main className="flex-1 md:ml-64">
          <div className="py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
              <h1 className="text-2xl font-semibold text-gray-900">My Archives</h1>
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
              <div className="py-4 space-y-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
                  <SearchBar onSearch={handleSearch} />
                  <button
                    type="button"
                    className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    <svg className="-ml-1 mr-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                    </svg>
                    New Archive
                  </button>
                </div>
                
                <FilterPanel onFilter={handleFilter} />
                
                <div className="grid grid-cols-1 gap-6">
                  {archives && archives.length > 0 ? (
                    archives.map((item) => (
                      <ArchiveItemCard
                        key={item.id}
                        id={item.id}
                        title={item.title}
                        description={item.description}
                        category={item.category}
                        tags={item.tags}
                        createdAt={item.created_at}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                      />
                    ))
                  ) : (
                    <div className="text-center py-12">
                      <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                      </svg>
                      <h3 className="mt-2 text-sm font-medium text-gray-900">No archives</h3>
                      <p className="mt-1 text-sm text-gray-500">Get started by creating a new archive.</p>
                      <div className="mt-6">
                        <button
                          type="button"
                          className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                        >
                          <svg className="-ml-1 mr-2 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                          </svg>
                          New Archive
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}