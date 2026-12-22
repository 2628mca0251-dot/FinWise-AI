import { Outlet } from 'react-router-dom';

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b p-4">FinWise AI</header>
      <main className="p-4">
        <Outlet />
      </main>
    </div>
  );
}
