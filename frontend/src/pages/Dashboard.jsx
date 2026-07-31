import React from "react";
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


                <div className="action-card">

                    🎬
                    <h3>
                        Nouvelle vidéo
                    </h3>

                    <p>
                        Créer un nouveau projet vidéo.
                    </p>

                </div>



                <div className="action-card">

                    📝
                    <h3>
                        Nouveau script
                    </h3>

                    <p>
                        Générer une histoire avec Ember.
                    </p>

                </div>



                <div className="action-card">

                    🖼️
                    <h3>
                        Storyboard
                    </h3>

                    <p>
                        Organiser les scènes.
                    </p>

                </div>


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