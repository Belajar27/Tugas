import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { INITIAL_CORPORATE_DATA } from '../lib/placeholderData';
import { loadContactsForAdmin, loadPublicDataset } from '../lib/repository';
import type { ContactMessage, CorporateDataset } from '../types/database';

interface DataContextValue {
  dataset: CorporateDataset;
  setDataset: React.Dispatch<React.SetStateAction<CorporateDataset>>;
  loading: boolean;
  error: string | null;
  warning: string | null;
  source: 'supabase' | 'local';
  refreshAll: () => Promise<void>;
  refreshContacts: () => Promise<ContactMessage[]>;
}

const DataContext = createContext<DataContextValue | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [dataset, setDataset] = useState<CorporateDataset>(INITIAL_CORPORATE_DATA);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | null>(null);
  const [source, setSource] = useState<'supabase' | 'local'>('local');

  const refreshAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await loadPublicDataset();
      setDataset((prev) => ({
        ...result.data,
        contacts: result.source === 'local' ? result.data.contacts : prev.contacts,
      }));
      setSource(result.source);
      setWarning(result.warning ?? null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal memuat data perusahaan.');
    } finally {
      setLoading(false);
    }
  }, []);

  const refreshContacts = useCallback(async (): Promise<ContactMessage[]> => {
    const items = await loadContactsForAdmin();
    setDataset((prev) => ({ ...prev, contacts: items }));
    return items;
  }, []);

  useEffect(() => {
    void refreshAll();
  }, [refreshAll]);

  return (
    <DataContext.Provider
      value={{ dataset, setDataset, loading, error, warning, source, refreshAll, refreshContacts }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useCorporateData(): DataContextValue {
  const ctx = useContext(DataContext);
  if (!ctx) {
    throw new Error('useCorporateData harus digunakan di dalam DataProvider.');
  }
  return ctx;
}
