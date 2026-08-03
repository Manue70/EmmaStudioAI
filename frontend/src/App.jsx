import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./App.css";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Ember from "./components/Ember/Ember";

import Dashboard from "./pages/Dashboard";
import ProjectDetails from "./pages/ProjectDetails";
import Projects from "./pages/Projects";
import Scripts from "./pages/Scripts";
import ScriptsEditor from "./pages/ScriptsEditor";
import Settings from "./pages/Settings";
import Storyboard from "./pages/Storyboard";
import StoryboardEditor from "./pages/StoryboardEditor";
import VideoEditor from "./pages/VideoEditor";
import Voices from "./pages/Voices";
import VoicesEditor from "./pages/VoicesEditor";

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Header />

        <div className="layout">
          <Sidebar />

          <main className="main-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />

              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:id" element={<ProjectDetails />} />
              <Route
                path="/projects/:id/scriptEditor"
                element={<ScriptsEditor />}
              />
              <Route
                path="/projects/:id/storyboard"
                element={<StoryboardEditor />}
              />
              <Route
                path="/projects/:id/voices"
                element={<VoicesEditor />}
              />
              <Route
                path="/projects/:id/edit"
                element={<VideoEditor />}
              />

              <Route path="/scripts" element={<Scripts />} />
              <Route path="/storyboard" element={<Storyboard />} />
              <Route path="/voices" element={<Voices />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </main>
        </div>

        {/* Ember est affiché sur toutes les pages */}
        <Ember />
      </div>
    </BrowserRouter>
  );
}

export default App;