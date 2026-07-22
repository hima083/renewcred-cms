export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-blue-700 text-white p-6">
      <h2 className="text-2xl font-bold mb-10">
        RenewCred
      </h2>

      <nav className="space-y-4">
        <button className="block w-full text-left px-4 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 transition">
          📊 Dashboard
        </button>

        <button className="block w-full text-left px-4 py-3 rounded-lg hover:bg-blue-600 transition">
          📝 Content
        </button>

        <button className="block w-full text-left px-4 py-3 rounded-lg hover:bg-blue-600 transition">
          ⚙️ Settings
        </button>
      </nav>
    </aside>
  );
}