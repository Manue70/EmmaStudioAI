import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import ProjectDetails from "./pages/ProjectDetails";
import Projects from "./pages/Projects";
import Scripts from "./pages/Scripts";
import ScriptsEditor from "./pages/ScriptsEditor";
import Settings from "./pages/Settings";
import StoryboardEditor from "./pages/StoryboardEditor";
import VideoEditor from "./pages/VideoEditor";
import VoicesEditor from "./pages/VoicesEditor";
import Storyboard from "./pages/Storyboard";
import Voices from "./pages/Voices";


import './App.css'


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


                <Route path="/settings" element={<Settings />} />


                <Route path="/projects/:id" element={<ProjectDetails />} />


                <Route path="/scripts" element={<Scripts />} />


                <Route path="/projects/:id/scriptEditor" element={<ScriptsEditor />} />


                <Route path="/projects/:id/storyboard" element={<StoryboardEditor />} />


                <Route path="/projects/:id/voices" element={<VoicesEditor />} />
                

                <Route  path="/projects/:id/edit" element={<VideoEditor  />} />

                <Route path="/storyboard" element={<Storyboard />} />

                <Route path="/voices" element={<Voices />} />


              </Routes>

          </main>


        </div>


      </div>

    </BrowserRouter>

  );

}


export default App;