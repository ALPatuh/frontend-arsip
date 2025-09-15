// Custom hook for archive data fetching

import { useState, useEffect } from 'react';
import { apiService } from './api';
import type { ArchiveItem } from '~/types';

export function useArchives() {
  const [archives, setArchives] = useState<ArchiveItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchArchives = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiService.getArchives();
      setArchives(data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch archives');
    } finally {
      setLoading(false);
    }
  };

  const createArchive = async (data: any) => {
    try {
      const newArchive = await apiService.createArchive(data);
      setArchives(prev => [newArchive, ...prev]);
      return newArchive;
    } catch (err: any) {
      setError(err.message || 'Failed to create archive');
      throw err;
    }
  };

  const updateArchive = async (id: string, data: any) => {
    try {
      const updatedArchive = await apiService.updateArchive(id, data);
      setArchives(prev => 
        prev.map(archive => 
          archive.id === id ? updatedArchive : archive
        )
      );
      return updatedArchive;
    } catch (err: any) {
      setError(err.message || 'Failed to update archive');
      throw err;
    }
  };

  const deleteArchive = async (id: string) => {
    try {
      await apiService.deleteArchive(id);
      setArchives(prev => prev.filter(archive => archive.id !== id));
    } catch (err: any) {
      setError(err.message || 'Failed to delete archive');
      throw err;
    }
  };

  const searchArchives = async (query: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiService.searchArchives(query);
      setArchives(data);
    } catch (err: any) {
      setError(err.message || 'Failed to search archives');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArchives();
  }, []);

  return {
    archives,
    loading,
    error,
    fetchArchives,
    createArchive,
    updateArchive,
    deleteArchive,
    searchArchives
  };
}