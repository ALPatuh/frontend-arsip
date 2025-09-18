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
      const data = await apiService.getArchives() as ArchiveItem[];
      setArchives(data);
    } catch (err: any) {
      const errorMessage = err?.message || 'Failed to fetch archives';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const createArchive = async (data: any) => {
    try {
      const newArchive = await apiService.createArchive(data) as ArchiveItem;
      setArchives(prev => [newArchive, ...prev]);
      return newArchive;
    } catch (err: any) {
      const errorMessage = err?.message || 'Failed to create archive';
      setError(errorMessage);
      throw new Error(errorMessage);
    }
  };

  const updateArchive = async (id: string, data: any) => {
    try {
      const updatedArchive = await apiService.updateArchive(id, data) as ArchiveItem;
      setArchives(prev => 
        prev.map(archive => 
          archive.id === id ? updatedArchive : archive
        )
      );
      return updatedArchive;
    } catch (err: any) {
      const errorMessage = err?.message || 'Failed to update archive';
      setError(errorMessage);
      throw new Error(errorMessage);
    }
  };

  const deleteArchive = async (id: string) => {
    try {
      await apiService.deleteArchive(id);
      setArchives(prev => prev.filter(archive => archive.id !== id));
    } catch (err: any) {
      const errorMessage = err?.message || 'Failed to delete archive';
      setError(errorMessage);
      throw new Error(errorMessage);
    }
  };

  const searchArchives = async (query: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiService.searchArchives(query) as ArchiveItem[];
      setArchives(data);
    } catch (err: any) {
      const errorMessage = err?.message || 'Failed to search archives';
      setError(errorMessage);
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