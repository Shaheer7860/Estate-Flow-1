import Sidebar from '@/components/dashboard/Sidebar';
import Header from '@/components/dashboard/Header';
import AuthGuard from '@/components/dashboard/AuthGuard';

export const metadata = {
  title: 'Dashboard - EstateFlow',
  description: 'Manage your real estate properties, tenants, and financials.',
};

export default function DashboardLayout({ children }) {
  return (
    <AuthGuard requiredRole="Admin">
      <div className="flex h-screen bg-gray-50 dark:bg-gray-950 overflow-hidden">
        <Sidebar />
        <div className="flex flex-col flex-1 overflow-hidden">
          <Header />
          <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
            {children}
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
