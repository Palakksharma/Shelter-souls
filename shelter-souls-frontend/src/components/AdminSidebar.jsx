import { Link } from "react-router-dom";

export default function AdminSidebar() {
  return (
    <aside className="bg-gray-900 text-white min-h-screen w-64 p-6 flex flex-col gap-6">
      <h2 className="text-2xl font-bold text-blue-300 mb-4">Admin Dashboard</h2>
      <nav className="flex flex-col gap-4">
        <Link to="/admin" className="hover:text-blue-400">Overview</Link>
        <Link to="/admin/shelters" className="hover:text-blue-400">Shelters</Link>
        <Link to="/admin/approvals" className="hover:text-blue-400">Approvals</Link>
        <Link to="/admin/analytics" className="hover:text-blue-400">Analytics</Link>
      </nav>
    </aside>
  );
}
