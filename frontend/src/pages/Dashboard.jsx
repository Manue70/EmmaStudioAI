import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import { getProjects } from "../api/projectsApi";

import "../styles/dashboard.css";


function Dashboard() {

    const [projects, setProjects] = useState([]);

    useEffect(() => {

        async function loadProjects(){

            const data = await getProjects();

            setProjects(data);

        }


        loadProjects();


    }, []);

    return (

        <section className="dashboard">


            {/* Accueil Ember */}
            <div className="welcome-card">

                <h1>
                    Bonjour 👋
                </h1>

                <h2>
                    Bienvenue dans Emma Studio AI
                </h2>

                <p>
                    Ember est prêt à t'aider à créer tes vidéos.
                </p>

            </div>



            {/* Actions rapides */}
            <div className="dashboard-actions">


                <Link 
                    to="/projects"
                    className="action-card"
                >

                    🎬

                    <h3>
                        Nouvelle vidéo
                    </h3>

                    <p>
                        Créer un nouveau projet vidéo.
                    </p>

                </Link>




                <Link 
                    to="/scripts"
                    className="action-card"
                >

                    📝

                    <h3>
                        Nouveau script
                    </h3>

                    <p>
                        Générer une histoire avec Ember.
                    </p>

                </Link>




                <Link 
                    to="/storyboard"
                    className="action-card"
                >

                    🖼️

                    <h3>
                        Storyboard
                    </h3>

                    <p>
                        Organiser les scènes.
                    </p>

                </Link>


            </div>





            {/* Projets récents */}
            <div className="recent-projects">


                <h2>
                    Derniers projets
                </h2>



                <div className="project-box">


                    {
                        projects.length === 0 ? (

                            <p>
                                Aucun projet pour le moment 🐉
                            </p>

                        ) : (


                            projects.slice(0,3).map(project => (

                                <Link

                                    key={project.id}

                                    to={`/projects/${project.id}`}

                                    className="dashboard-project"

                                >

                                    <h3>
                                        🎬 {project.name}
                                    </h3>


                                    <p>
                                        {project.type}
                                    </p>


                                    <p>
                                        Progression : {project.progress}%
                                    </p>


                                </Link>

                            ))

                        )
                    }


                </div>



            </div>



        </section>

    );

}


export default Dashboard;