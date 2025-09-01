import ProjectTable from "../components/ProjectTable";

export default function Dashboard({ projects }) {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800">📊 Project Overview</h2>
      <div className="bg-white shadow-lg rounded-xl p-4">
        <ProjectTable projects={projects} />
      </div>
    </div>
  );
}
