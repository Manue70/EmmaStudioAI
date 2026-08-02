import "../../styles/modal.css";
import { useState } from "react";
import { createProject } from "../../api/projectsApi";


    function ProjectModal({ onClose, refreshProjects }) {



    const [name, setName] = useState("");

    const [type, setType] = useState("YouTube");

    const [language, setLanguage] = useState("Français");

    const [style, setStyle] = useState("Réaliste");

    const [duration, setDuration] = useState("5 minutes");

    return (

        <div className="modal-overlay">

            <div className="project-modal">

                <h2>
                    📁 Nouveau projet
                </h2>

                <p className="modal-subtitle">
                    Crée un nouveau projet vidéo avec Emma Studio AI.
                </p>


                <div className="form-group">

                    <label>
                        Nom du projet
                    </label>

                    <input

                        type="text"

                        value={name}

                        onChange={(e) => setName(e.target.value)}

                        placeholder="Ex : Mon premier documentaire"

                    />

                </div>


                <div className="form-group">

                    <label>
                        Type de vidéo
                    </label>

                    <select

                        value={type}

                        onChange={(e) => setType(e.target.value)}

                    >

                        <option>YouTube</option>
                        <option>Shorts</option>
                        <option>TikTok</option>
                        <option>Instagram</option>

                    </select>

                </div>


                <div className="form-group">

                    <label>
                        Langue
                    </label>

                    <select

                        value={language}

                        onChange={(e) => setLanguage(e.target.value)}

                    >

                        <option>Français</option>
                        <option>English</option>

                    </select>

                </div>


                <div className="form-group">

                    <label>
                        Style
                    </label>

                    <select

                        value={style}

                        onChange={(e) => setStyle(e.target.value)}

                    >

                        <option>Réaliste</option>
                        <option>Cinématique</option>
                        <option>Éducatif</option>
                        <option>Humoristique</option>

                    </select>

                </div>


                <div className="form-group">

                    <label>
                        Durée
                    </label>

                   <select

                        value={duration}

                        onChange={(e) => setDuration(e.target.value)}

                    >

                        <option>30 secondes</option>
                        <option>1 minute</option>
                        <option>5 minutes</option>
                        <option>10 minutes</option>

                    </select>

                </div>


                <div className="modal-buttons">

                    <button 
                        className="cancel-btn"
                        onClick={onClose}
                    >
                        Annuler
                    </button>

                    <button

                        className="create-btn"

                        onClick={async () => {

                            const newProject = {

                                name:name,

                                type:type,

                                style:style,

                                duration:duration

                            };


                            await createProject(newProject);


                            refreshProjects();


                            onClose();

                        }}

                    >

                        Créer le projet

                    </button>

                </div>

            </div>

        </div>

    );

}

export default ProjectModal;