import { useState, useEffect } from "react";
import { getProjects, deleteProject as deleteProjectApi } from "../api/projectsApi";

import "../styles/projects.css";

import ProjectModal from "../components/projects/ProjectModal";

import ProjectCard from "../components/projects/ProjectCard";

import "../styles/projectCard.css";


function Projects() {


    const [isModalOpen, setIsModalOpen] = useState(false);


    const [projects, setProjects] = useState([]);



    // Charger les projets depuis PostgreSQL

    async function loadProjects() {

        try {

            const data = await getProjects();

            setProjects(data);


        } catch (error) {

            console.error(
                "Erreur chargement projets :",
                error
            );

        }

    }



    useEffect(() => {

        loadProjects();

    }, []);





    async function deleteProject(projectId) {

        try {

            await deleteProjectApi(projectId);


            await loadProjects();


        } catch(error) {

            console.error(
                "Erreur suppression projet :",
                error
            );

        }

    }




    return (

        <section className="projects-page">



            <div className="projects-header">


                <div>

                    <h1>
                        📁 Mes projets
                    </h1>


                    <p>
                        Tous tes projets vidéo sont regroupés ici.
                    </p>


                </div>



                <button

                    className="new-project-btn"

                    onClick={() => setIsModalOpen(true)}

                >

                    + Nouveau projet

                </button>


            </div>




            <div className="projects-container">


                {
                    projects.length === 0 ? (

                        <div className="empty-projects">

                            <h2>
                                Aucun projet
                            </h2>


                            <p>
                                Crée ton premier projet avec Ember 🐉
                            </p>


                        </div>


                    ) : (


                        <div className="projects-list">


                            {

                                projects.map((project) => (


                                    <ProjectCard

                                        key={project.id}

                                        project={project}

                                        onDelete={deleteProject}

                                    />


                                ))

                            }


                        </div>


                    )

                }


            </div>




            {

                isModalOpen && (


                    <ProjectModal


                        onClose={() => setIsModalOpen(false)}


                        refreshProjects={loadProjects}


                    />


                )

            }



        </section>

    );

}


export default Projects;