export default function Navbar({ onAddProject }) {
  return (
    <div className="flex justify-between items-center bg-gray-900 text-white px-6 py-4 shadow-md">
      <h1 className="text-xl font-bold tracking-wide">🚀 Kalvium Labs Tracker</h1>
      <button
        onClick={onAddProject}
        className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition"
      >
        + Add Project
      </button>
    </div>
  );
}
