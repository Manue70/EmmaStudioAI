import "../../styles/projectCard.css";
import { useNavigate } from "react-router-dom";

function ProjectCard({ project, onDelete }) {

     const navigate = useNavigate();

    return (

        <div className="project-card">


            <div className="project-thumbnail">

                🎬

            </div>



            <div className="project-info">


                <h2>
                    {project.name}
                </h2>



                <p>
                    🎥 {project.type}
                </p>


                <p>
                    🎨 {project.style}
                </p>


                <p>
                    ⏱️ {project.duration}
                </p>

                <p>
                    📝 Script : 
                    {
                        project.script 
                        ? " ✅ Terminé" 
                        : " ⏳ En attente"
                    }
                </p>


                <div className="progress-container">

                    <div 
                        className="progress-bar"
                        style={{
                            width: `${project.progress || 0}%`
                        }}
                    >

                    </div>

                </div>


                <p>
                    Progression : {project.progress || 0}%
                </p>

                <div className="project-status">

                    📝 {project.status || "En préparation"}

                </div>



                <div className="project-progress">


                    <div className="progress-label">

                        <span>
                            Progression
                        </span>

                        <span>
                            {project.progress || 0}%
                        </span>

                    </div>



                    <div className="progress-bar">


                        <div

                            className="progress-fill"

                            style={{
                                width:`${project.progress || 0}%`
                            }}

                        >

                        </div>


                    </div>


                </div>



                <div className="project-actions">


                    <button

                        className="open-btn"

                        onClick={() => navigate(`/projects/${project.id}`)}

                    >

                        Ouvrir

                    </button>



                    <button

                        className="delete-btn"

                        onClick={() => onDelete(project.id)}

                    >

                        Supprimer

                    </button>


                </div>


            </div>


        </div>

    );

}


export default ProjectCard;