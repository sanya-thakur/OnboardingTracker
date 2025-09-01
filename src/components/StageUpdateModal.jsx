import { useState } from "react";

export default function StageUpdateModal({ stage, existing, onClose, onSave }) {
  const [status, setStatus] = useState(existing?.status || "Pending");
  const [notes, setNotes] = useState(existing?.notes || "");

  const handleSave = () => {
    const update = {
      stage,
      status,
      notes,
      date: new Date().toISOString().slice(0, 10),
    };
    onSave(update); // ✅ this updates parent state
    onClose();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white p-6 rounded-xl w-96 shadow-lg animate-fadeIn">
        <h2 className="text-xl font-bold mb-4">Update Stage – {stage}</h2>

        <label className="block text-sm font-medium">Status</label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border p-2 w-full mb-3 rounded"
        >
          <option value="Pending">Pending</option>
          <option value="Done">Done</option>
          <option value="In Progress">In Progress</option>
        </select>

        <label className="block text-sm font-medium">Notes</label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Enter notes/logs"
          className="border p-2 w-full mb-3 rounded"
          rows={3}
        />

        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-3 py-1 rounded bg-gray-300">
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-3 py-1 rounded bg-blue-600 text-white"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
