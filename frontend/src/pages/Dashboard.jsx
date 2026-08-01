import React from "react";
import { Link } from "react-router-dom";
import "../styles/dashboard.css";


function Dashboard() {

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

                    Aucun projet pour le moment 🐉

                </div>



            </div>



        </section>

    );

}


export default Dashboard;