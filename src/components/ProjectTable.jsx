import { Link } from "react-router-dom";

export default function ProjectTable({ projects }) {
  return (
    <div className="overflow-x-auto mt-6">
      <table className="w-full border-collapse bg-white shadow-md rounded-lg overflow-hidden">
        <thead className="bg-gray-200">
          <tr>
            <th className="px-4 py-2 text-left">Project</th>
            <th className="px-4 py-2 text-left">Client</th>
            <th className="px-4 py-2 text-left">Stage</th>
            <th className="px-4 py-2 text-left">Last Updated</th>
            <th className="px-4 py-2 text-left">Owner</th>
            <th className="px-4 py-2 text-left">Next Step</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((p) => (
            <tr key={p.id} className="border-t hover:bg-gray-100">
              <td className="px-4 py-2 font-medium text-blue-600">
                <Link to={`/project/${p.id}`}>{p.name}</Link>
              </td>
              <td className="px-4 py-2">{p.client}</td>
              <td className="px-4 py-2">{p.stage}</td>
              <td className="px-4 py-2">{p.lastUpdated}</td>
              <td className="px-4 py-2">{p.owner}</td>
              <td className="px-4 py-2">{p.nextStep}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
