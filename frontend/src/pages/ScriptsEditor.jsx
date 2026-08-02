import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";

import { getProject, updateScript } from "../api/projectsApi";

import "../styles/script-editor.css";


function ScriptEditor() {


    const { id } = useParams();



    const [project, setProject] = useState(null);


    useEffect(() => {


        async function loadProject(){


            const data = await getProject(id);


            setProject(data);


        }


        loadProject();


    }, [id]);


    const [prompt, setPrompt] = useState("");

    const [script, setScript] = useState("");
    useEffect(() => {

        if(project){

            setScript(project.script || "");

        }

    }, [project]);



    if (!project) {

        return (

            <section className="script-editor">

                <h1>
                    Projet introuvable
                </h1>

            </section>

        );

    }



    function generateScript() {


        const generated = `

                🎬 ${project.name}


                Introduction :

                ${prompt}


                Chapitre 1 :

                Développement de l'histoire...


                Chapitre 2 :

                Les événements principaux...


                Conclusion :

                Fin de la vidéo.

                        `;


        setScript(generated);

    }

    async function saveScript(){


        await updateScript(

            project.id,

            script

        );


        alert("Script sauvegardé dans PostgreSQL 🐉");


    }

    return (

        <section className="script-editor">


            <div className="script-header">


                <h1>
                    📝 Script Editor
                </h1>


                <p>
                    Projet : {project.name}
                </p>


            </div>




            <div className="script-generator">


                <h2>
                    Demande à Ember 🐉
                </h2>



                <textarea

                    value={prompt}

                    onChange={(e) => setPrompt(e.target.value)}

                    placeholder="Décris la vidéo que tu veux créer..."

                />



                <button

                    onClick={generateScript}

                >

                    ✨ Générer le script

                </button>


            </div>





            <div className="script-result">


                <h2>
                    Résultat
                </h2>


                <textarea

                    value={script}

                    readOnly

                />

                
                <button onClick={saveScript}>
                    💾 Sauvegarder le script
                </button>   



            </div>



        </section>

    );


}


export default ScriptEditor;