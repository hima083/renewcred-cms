type NavbarProps = {
  onLogout: () => void;
};

export default function Navbar({ onLogout }: NavbarProps) {
  return (
    <header className="bg-white shadow-md border-b px-6 py-4 flex justify-between items-center">
      <div>
        <h1 className="text-2xl font-bold text-blue-700">
          RenewCred CMS
        </h1>
        <p className="text-gray-500 text-sm">
          Content Management Dashboard
        </p>
      </div>

      <button
        onClick={onLogout}
        className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg transition"
      >
        Logout
      </button>
    </header>
  );
}