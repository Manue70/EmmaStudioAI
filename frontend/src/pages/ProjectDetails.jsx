import { useParams } from "react-router-dom";
import ProjectStepCard from "../components/projects/ProjectStepCard";
import "../styles/project-details.css";


function ProjectDetails() {


    const { id } = useParams();



    const projects = JSON.parse(

        localStorage.getItem("emmaProjects")

    ) || [];



    const project = projects.find(

        (item) => item.id === Number(id)

    );



    if (!project) {

        return (

            <section className="project-details">

                <h1>
                    Projet introuvable
                </h1>

            </section>

        );

    }



    return (

        <section className="project-details">


            <h1>
                🎬 {project.name}
            </h1>



            <p>
                🎥 Type : {project.type}
            </p>



            <p>
                🎨 Style : {project.style}
            </p>



            <p>
                ⏱️ Durée : {project.duration}
            </p>



            <p>
                📝 Étape actuelle : {project.status}
            </p>



            <p>
                Progression : {project.progress}%
            </p>


            <div className="project-workflow">


                <ProjectStepCard

                    icon="📝"

                    title="Script"

                    description="Créer ou améliorer le scénario."

                     path={`/projects/${project.id}/script`}

                />



                <ProjectStepCard

                    icon="🎨"

                    title="Storyboard"

                    description="Organiser les scènes de la vidéo."

                    path={`/projects/${project.id}/storyboard`}

                />



                <ProjectStepCard

                    icon="🎤"

                    title="Voix"

                    description="Choisir la voix du narrateur."

                    path={`/projects/${project.id}/voices`}

                />



                <ProjectStepCard

                    icon="🎬"

                    title="Montage"

                    description="Assembler la vidéo finale."

                    path={`/projects/${project.id}/edit`}

                />


            </div>



        </section>

    );

}


export default ProjectDetails;