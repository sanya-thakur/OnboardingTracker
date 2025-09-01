import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import AddProjectModal from "./components/AddProjectModal";
import Dashboard from "./pages/Dashboard";
import ProjectDetail from "./pages/ProjectDetail";
import { sampleProjects } from "./data";

export default function App() {
  const [projects, setProjects] = useState(sampleProjects);
  const [showModal, setShowModal] = useState(false);

  const addProject = (project) => {
    setProjects([...projects, project]);
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <Navbar onAddProject={() => setShowModal(true)} />
        <Routes>
          <Route path="/" element={<Dashboard projects={projects} />} />
          <Route
          path="/project/:id"
          element={<ProjectDetail projects={projects} setProjects={setProjects} />}
        />


        </Routes>
        {showModal && (
          <AddProjectModal onClose={() => setShowModal(false)} onSave={addProject} />
        )}
      </div>
    </Router>
  );
}
