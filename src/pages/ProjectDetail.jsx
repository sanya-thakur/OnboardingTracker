import { useState } from "react";
import { useParams } from "react-router-dom";
import { STAGES } from "../data";
import StageBadge from "../components/StageBadge";
import StageUpdateModal from "../components/StageUpdateModal";

export default function ProjectDetail({ projects, setProjects }) {
  const { id } = useParams();
  const [editingStage, setEditingStage] = useState(null);
  const project = projects.find((p) => p.id === Number(id));

  if (!project) return <p className="p-6">Project not found</p>;

  const handleSaveStage = (update) => {
    const updatedProjects = projects.map((p) => {
      if (p.id !== project.id) return p;

      const existing = p.updates.find((u) => u.stage === update.stage);
      let updates;
      if (existing) {
        updates = p.updates.map((u) =>
          u.stage === update.stage ? update : u
        );
      } else {
        updates = [...p.updates, update];
      }

      return {
        ...p,
        updates,
        stage: update.status === "Done" ? update.stage : p.stage,
        lastUpdated: update.date,
      };
    });

    setProjects(updatedProjects);
  };

  // 🔹 Progress bar calculation
  const currentIndex = STAGES.indexOf(project.stage);
  const progressPercent =
    currentIndex === -1 ? 0 : ((currentIndex + 1) / STAGES.length) * 100;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-2">{project.name}</h2>
      <p className="text-gray-600 mb-4">Client: {project.client}</p>

      {/* 🔹 Progress bar */}
      <div className="mb-6">
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          {STAGES.map((stage, idx) => (
            <span key={idx}>{stage}</span>
          ))}
        </div>
        <div className="w-full bg-gray-200 h-2 rounded-full">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>
      </div>

      {/* 🔹 Stage Updates */}
      <h3 className="text-xl font-semibold mb-2">📌 Stage Updates</h3>
      <ul className="space-y-2">
        {STAGES.map((stage) => {
          const update = project.updates.find((u) => u.stage === stage);
          return (
            <li
              key={stage}
              className="flex justify-between items-center bg-white shadow-sm p-3 rounded-lg"
            >
              <div>
                <StageBadge stage={stage} /> –{" "}
                {update
                  ? `${update.status} (${update.date}) - ${update.notes}`
                  : "Not started"}
              </div>
              <button
                onClick={() => setEditingStage(stage)}
                className="text-sm bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
              >
                Edit
              </button>
            </li>
          );
        })}
      </ul>

      {editingStage && (
        <StageUpdateModal
          stage={editingStage}
          existing={project.updates.find((u) => u.stage === editingStage)}
          onClose={() => setEditingStage(null)}
          onSave={handleSaveStage}
        />
      )}
    </div>
  );
}
