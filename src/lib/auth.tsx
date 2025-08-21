import React, { createContext, useContext, useEffect, useState } from 'react';

type User = { discordId: string; username: string; avatar?: string };

type AuthCtx = { user: User | null; loading: boolean; refresh: () => Promise<void> };
const Ctx = createContext<AuthCtx>({ user: null, loading: true, refresh: async () => {} });

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User|null>(null);
  const [loading, setLoading] = useState(true);

  async function refresh() {
    setLoading(true);
    try {
      const res = await fetch('/api/me', { credentials: 'include' });
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
      } else {
        setUser(null);
      }
    } finally { setLoading(false); }
  }

  useEffect(() => { refresh(); }, []);
  return <Ctx.Provider value={{ user, loading, refresh }}>{children}</Ctx.Provider>;
}

export function useAuth() { return useContext(Ctx); }
