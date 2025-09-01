import { useState } from "react";
import { STAGES } from "../data";

export default function AddProjectModal({ onClose, onSave }) {
  const [form, setForm] = useState({
    name: "",
    client: "",
    owner: "",
    nextStage: STAGES[0], // default dropdown selection
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    if (!form.name || !form.client) return alert("Fill all required fields!");
    onSave({
      ...form,
      id: Date.now(),
      stage: "-",   // means not started yet
      nextStep: form.nextStage,
      lastUpdated: new Date().toISOString().slice(0, 10),
      updates: [],  // no stages completed yet
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white p-6 rounded-xl w-96 shadow-lg animate-fadeIn">
        <h2 className="text-xl font-bold mb-4">➕ Add Project</h2>

        <input
          name="name"
          placeholder="Project Name"
          value={form.name}
          onChange={handleChange}
          className="border p-2 w-full mb-2 rounded"
        />
        <input
          name="client"
          placeholder="Client Name"
          value={form.client}
          onChange={handleChange}
          className="border p-2 w-full mb-2 rounded"
        />
        <input
          name="owner"
          placeholder="Owner"
          value={form.owner}
          onChange={handleChange}
          className="border p-2 w-full mb-2 rounded"
        />

        {/* Dropdown for next stage */}
        <label className="block text-sm font-medium mt-3 mb-1">Next Stage</label>
        <select
          name="nextStage"
          value={form.nextStage}
          onChange={handleChange}
          className="border p-2 w-full rounded"
        >
          {STAGES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <div className="flex justify-end gap-2 mt-4">
          <button onClick={onClose} className="px-3 py-1 rounded bg-gray-300">
            Cancel
          </button>
          <button onClick={handleSave} className="px-3 py-1 rounded bg-blue-600 text-white">
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
