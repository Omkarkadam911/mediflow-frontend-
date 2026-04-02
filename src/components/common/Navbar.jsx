import { useLocation } from 'react-router-dom';

const pageTitles = {
  '/': 'Dashboard',
  '/inventory': 'Inventory',
  '/analytics': 'Analytics',
};

export default function Navbar() {
  const { pathname } = useLocation();
  const title = pageTitles[pathname] || 'MediFlow';

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      <div>
        <h1 className="text-xl font-semibold text-gray-800">{title}</h1>
        <p className="text-xs text-gray-400 mt-0.5">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>
      <div className="flex items-center gap-3">
        <div className="relative">
          <div className="w-2 h-2 bg-red-500 rounded-full absolute -top-0.5 -right-0.5"></div>
          <button className="w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors">
            🔔
          </button>
        </div>
      </div>
    </header>
  );
}
