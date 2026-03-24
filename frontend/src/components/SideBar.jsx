import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 bg-white shadow-lg min-h-screen p-6">
      <h1 className="text-2xl font-bold mb-10 text-indigo-600">Metrix</h1>

      <nav className="space-y-6">
        <Link
          to="/dashboard"
          className="flex items-center gap-3 text-indigo-600 font-medium"
        >
          📊 Dashboard
        </Link>

        <Link to="/orders" className="flex items-center gap-3 text-gray-600">
          📦 Orders
        </Link>

        <Link to="/customers" className="flex items-center gap-3 text-gray-600">
          👤 Customers
        </Link>

        <Link to="/inventory" className="flex items-center gap-3 text-gray-600">
          📦 Inventory
        </Link>

        <Link to="/settings" className="flex items-center gap-3 text-gray-600">
          ⚙️ Settings
        </Link>
      </nav>
    </div>
  );
}
