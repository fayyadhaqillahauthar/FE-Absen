'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

// Ini adalah komponen layout yang akan membungkus halaman dashboard
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  useEffect(() => {
    // --- LOGIKA PROTEKSI HALAMAN ---
    const isAuthenticated = localStorage.getItem('user_authenticated');
    if (isAuthenticated !== 'true') {
      // Jika user belum login, tendang kembali ke halaman login
      router.push('/login');
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('user_authenticated');
    router.push('/login');
  };

  return (
    <div className="flex h-screen bg-gray-200">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 text-white flex flex-col">
        <div className="p-4 text-2xl font-bold">Absensi Co.</div>
        <nav className="flex-1 px-2 space-y-1">
          <a href="/dashboard" className="block px-4 py-2 text-sm rounded-md bg-gray-900">Dashboard</a>
          <a href="#" className="block px-4 py-2 text-sm rounded-md hover:bg-gray-700">Data Karyawan</a>
          <a href="#" className="block px-4 py-2 text-sm rounded-md hover:bg-gray-700">Laporan Absensi</a>
        </nav>
      </aside>

      {/* Konten Utama */}
      <div className="flex-1 flex flex-col">
        <header className="flex items-center justify-between p-4 bg-white border-b">
          <h1 className="text-xl font-semibold">Dashboard Admin</h1>
          <button 
            onClick={handleLogout}
            className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700"
          >
            Logout
          </button>
        </header>
        <main className="flex-1 p-6 overflow-y-auto">
            {children}
        </main>
      </div>
    </div>
  );
}