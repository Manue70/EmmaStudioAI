import React from "react";
import Ember from "../assets/images/Ember.png";
import "../styles/sidebar.css";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">

      {/* Mascotte Ember */}
      <div className="sidebar-header">

        <img
          src={Ember}
          alt="Ember le dragon"
          className="ember-logo"
        />

        <h2> Ember</h2>

        <p>Emma Studio AI</p>

      </div>


      <hr />


      {/* Navigation */}
      <nav className="sidebar-menu">

        <Link to="/">
          📁 Dashboard
        </Link>

        <Link to="/projects">
          🎬 Mes projets
        </Link>

        <Link to="/scripts">
          📝 Scripts
        </Link>

        <Link to="/storyboard">
          🖼️ Storyboard
        </Link>

        <Link to="/voices">
          🎙️ Voix
        </Link>

        <Link to="/settings">
          ⚙️ Paramètres
        </Link>

      </nav>

    </aside>
  );
}

export default Sidebar;