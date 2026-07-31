import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import Scripts from "./pages/Scripts";
import Storyboard from "./pages/Storyboard";
import Voices from "./pages/Voices";
import Settings from "./pages/Settings";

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

              <Route path="/scripts" element={<Scripts />} />

              <Route path="/storyboard" element={<Storyboard />} />

              <Route path="/voices" element={<Voices />} />

              <Route path="/settings" element={<Settings />} />

            </Routes>

          </main>


        </div>


      </div>

    </BrowserRouter>

  );

}


export default App;