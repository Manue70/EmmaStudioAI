import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import { getProject } from "../api/projectsApi";

import VideoStatusCard from "../components/video/VideoStatusCard";

import "../styles/video-editor.css";


function VideoEditor() {

    const { id } = useParams();


const [project, setProject] = useState(null);


const [message, setMessage] = useState("");


const [generating, setGenerating] = useState(false);


const [progress, setProgress] = useState(0);



useEffect(() => {


    async function loadProject(){


        const data = await getProject(id);


        setProject(data);


        setProgress(data.progress || 0);


    }


    loadProject();


}, [id]);

    const [steps, setSteps] = useState([
        {
            name:"Vérification du script",
            done:false
        },
        {
            name:"Préparation du storyboard",
            done:false
        },
        {
            name:"Préparation de la voix",
            done:false
        },
        {
            name:"Assemblage vidéo",
            done:false
        }
    ]);

   





    if(!project){

        return (

            <h1>
                Projet introuvable
            </h1>

        );

    }

    function generateVideo(){


        if(!project.script){

            setMessage("❌ Script manquant");

            return;

        }


        if(!project.storyboard || project.storyboard.length === 0){

            setMessage("❌ Storyboard manquant");

            return;

        }


        if(!project.voice){

            setMessage("❌ Voix manquante");

            return;

        }



        setGenerating(true);

        setMessage("🐉 Ember prépare ta vidéo...");



        let current = 0;



        const timer = setInterval(()=>{


            setSteps(oldSteps => {


                return oldSteps.map((step,index)=>{


                    if(index === current){

                        return {

                            ...step,

                            done:true

                        };

                    }


                    return step;


                });


            });



            setProgress(old => {


                const value = old + 6;


                return value >=100 ? 100 : value;


            });



            current++;



            if(current >= steps.length){


                clearInterval(timer);


                setMessage(

                    "🎉 Vidéo prête !"

                );


                setGenerating(false);


            }



        },1500);



    }


    return (

        <section className="video-editor">


            <div className="video-header">


                <h1>

                    🎬 Montage vidéo

                </h1>


                <p>

                    Projet : {project.name}

                </p>


            </div>





            <div className="video-status-grid">


                <VideoStatusCard

                    icon="📝"

                    title="Script"

                    description="Scénario de la vidéo"

                    status={

                        project.script

                        ?

                        "✔ Disponible"

                        :

                        "❌ Manquant"

                    }

                />





                <VideoStatusCard

                    icon="🖼️"

                    title="Storyboard"

                    description="Organisation des scènes"

                    status={

                        project.storyboard?.length

                        ?

                        `✔ ${project.storyboard.length} scènes`

                        :

                        "❌ Aucune scène"

                    }

                />





                <VideoStatusCard

                    icon="🎙️"

                    title="Voix"

                    description="Narration"

                    status={

                        project.voice

                        ?

                        `✔ ${project.voice}`

                        :

                        "❌ Non choisie"

                    }

                />


            </div>






            <div className="video-preview">


                🎥


                <h2>

                    Aperçu vidéo

                </h2>


                <p>

                    Aucun rendu vidéo pour le moment.

                </p>



            </div>





            <button 

                className="generate-video-btn"

                onClick={generateVideo}


                
            >      
             
                🚀 Générer la vidéo
            </button>

            {
                message && (

                    <div className="video-message">

                        {message}

                    </div>

                )
            }



        </section>

    );

}



export default VideoEditor;