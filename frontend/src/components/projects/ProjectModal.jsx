import "../../styles/modal.css";
import { useState } from "react";


    function ProjectModal({ onClose, addProject }) {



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

                    <select>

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

                    <select>

                        <option>Français</option>
                        <option>English</option>

                    </select>

                </div>


                <div className="form-group">

                    <label>
                        Style
                    </label>

                    <select>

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

                    <select>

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

                        onClick={() => {


                            const newProject = {

                                id: Date.now(),

                                name:name,

                                type:type,

                                language:language,

                                style:style,

                                duration:duration,

                                status:"Script",
                                
                                progress:10

                            };


                            addProject(newProject);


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