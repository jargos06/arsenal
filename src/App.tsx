import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Toasts from './components/Toasts';
import DetailPage from './pages/DetailPage';
import EditorPage from './pages/EditorPage';
import GeneratorPage from './pages/GeneratorPage';
import HistoryPage from './pages/HistoryPage';
import LibraryPage from './pages/LibraryPage';

function Layout() {
  return (
    <div className="flex min-h-screen bg-surface-950">
      <Sidebar />
      <main className="min-w-0 flex-1 p-6 lg:p-8">
        <Outlet />
      </main>
      <Toasts />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<LibraryPage />} />
        <Route path="generateur" element={<GeneratorPage />} />
        <Route path="historique" element={<HistoryPage />} />
        <Route path="arme/:id" element={<DetailPage />} />
        <Route path="arme/:id/modifier" element={<EditorPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
