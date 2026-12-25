import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import type { AdminUser } from '../types/database';

interface AuthContextValue {
  user: AdminUser | null;
  loading: boolean;
  isSupabaseMode: boolean;
  authError: string | null;
  signInWithSupabase: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  enterLocalPreviewSession: (fullName: string, email: string) => void;
  signOut: () => Promise<void>;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

async function fetchAuthorizedAdminRecord(userId: string): Promise<AdminUser | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('admin_users')
    .select('*')
    .eq('user_id', userId)
    .eq('is_active', true)
    .maybeSingle();

  if (error || !data) return null;
  return data as AdminUser;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState<boolean>(isSupabaseConfigured);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setLoading(false);
      return;
    }

    const client = supabase;
    let active = true;

    const hydrate = async () => {
      try {
        const { data } = await client.auth.getSession();
        if (!active) return;
        const sessionUser = data.session?.user;
        if (sessionUser) {
          const adminRecord = await fetchAuthorizedAdminRecord(sessionUser.id);
          if (!active) return;
          if (adminRecord) {
            setUser(adminRecord);
            setAuthError(null);
          } else {
            await client.auth.signOut();
            setUser(null);
            setAuthError('Akun ini tidak terdaftar sebagai administrator aktif di tabel admin_users.');
          }
        } else {
          setUser(null);
        }
      } catch {
        if (active) setUser(null);
      } finally {
        if (active) setLoading(false);
      }
    };

    void hydrate();

    const { data: listener } = client.auth.onAuthStateChange((_event, session) => {
      if (!session?.user) {
        setUser(null);
        return;
      }
      void fetchAuthorizedAdminRecord(session.user.id).then((adminRecord) => {
        if (!active) return;
        if (adminRecord) {
          setUser(adminRecord);
          setAuthError(null);
        } else {
          setUser(null);
          setAuthError('Akses ditolak. Pengguna bukan administrator yang berwenang.');
        }
      });
    });

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const signInWithSupabase = useCallback(
    async (email: string, password: string): Promise<{ ok: boolean; error?: string }> => {
      setAuthError(null);
      if (!isSupabaseConfigured || !supabase) {
        return {
          ok: false,
          error: 'Koneksi Supabase belum dikonfigurasi pada variabel lingkungan.',
        };
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error || !data.user) {
        const message = 'Email atau kata sandi tidak sesuai, atau akun belum diaktifkan.';
        setAuthError(message);
        return { ok: false, error: message };
      }

      const adminRecord = await fetchAuthorizedAdminRecord(data.user.id);
      if (!adminRecord) {
        await supabase.auth.signOut();
        const message = 'Akun berhasil masuk namun belum memiliki hak akses administrator aktif.';
        setAuthError(message);
        return { ok: false, error: message };
      }

      setUser(adminRecord);
      return { ok: true };
    },
    []
  );

  // Sesi pratinjau lokal hanya disimpan di memori React (bukan localStorage/token statis)
  const enterLocalPreviewSession = useCallback((fullName: string, email: string) => {
    if (isSupabaseConfigured) return;
    const now = new Date().toISOString();
    setAuthError(null);
    setUser({
      id: 'preview-admin',
      user_id: 'preview-session',
      email: email.trim() || 'pratinjau@contoh-sorongenergi.example',
      full_name: fullName.trim() || 'Administrator Pratinjau',
      role: 'admin',
      is_active: true,
      created_at: now,
      updated_at: now,
    });
  }, []);

  const signOut = useCallback(async () => {
    setAuthError(null);
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
  }, []);

  const clearError = useCallback(() => setAuthError(null), []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isSupabaseMode: isSupabaseConfigured,
        authError,
        signInWithSupabase,
        enterLocalPreviewSession,
        signOut,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth harus digunakan di dalam AuthProvider.');
  }
  return ctx;
}
