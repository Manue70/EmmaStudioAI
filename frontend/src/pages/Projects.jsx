import { useState, useEffect } from "react";

import "../styles/projects.css";

import ProjectModal from "../components/projects/ProjectModal";

import ProjectCard from "../components/projects/ProjectCard";

import "../styles/projectCard.css";


function Projects() {


    const [isModalOpen, setIsModalOpen] = useState(false);


    const [projects, setProjects] = useState(() => {

        const savedProjects = localStorage.getItem("emmaProjects");

        return savedProjects
            ? JSON.parse(savedProjects)
            : [];

    });

   
    useEffect(() => {

        localStorage.setItem(
            "emmaProjects",
            JSON.stringify(projects)
        );

    }, [projects]);


    function addProject(project){

        setProjects([
            ...projects,
            project
        ]);

    }


    function deleteProject(projectId){

        const updatedProjects = projects.filter(
            (project) => project.id !== projectId
        );


         setProjects(updatedProjects);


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

                        addProject={addProject}

                    />

                )
            }


        </section>

    );

}


export default Projects;