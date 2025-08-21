import React from 'react';
import { useAuth } from '@/lib/auth';

export default function AuthGate({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen grid place-items-center">
        <div className="text-center">
          <div className="animate-pulse text-2xl font-bold">جارِ التحميل...</div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen grid place-items-center p-6">
        <div className="max-w-md w-full bg-white/70 dark:bg-zinc-900/70 backdrop-blur rounded-2xl shadow p-8 text-center space-y-4">
          <h1 className="text-2xl font-extrabold">تسجيل الدخول مطلوب</h1>
          <p className="text-sm opacity-80">قبل الدخول للموقع، سجّل دخولك بديسكورد.</p>
          <a
            href="/api/auth/discord"
            className="inline-flex items-center justify-center rounded-2xl px-5 py-3 font-semibold border hover:opacity-90"
          >
            تسجيل الدخول عبر Discord
          </a>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
