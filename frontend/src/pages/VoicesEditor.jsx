import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";

import { getProject, updateVoice } from "../api/projectsApi";

import VoiceCard from "../components/voices/VoiceCard";


import "../styles/voices-editor.css";


function VoicesEditor() {


    const { id } = useParams();


    const [project, setProject] = useState(null);

    const [selectedVoice, setSelectedVoice] = useState({});

    const [speed, setSpeed] = useState(1);

    const [tone, setTone] = useState(1);

    const voices = [

        {
            id:1,
            name:"Ember douce",
            description:"Voix chaleureuse et calme"
        },

        {
            id:2,
            name:"Ember aventure",
            description:"Voix dynamique pour les histoires"
        },

        {
            id:3,
            name:"Ember documentaire",
            description:"Voix sérieuse et professionnelle"
        },
    
    ];



    useEffect(() => {


        async function loadProject(){

            const data = await getProject(id);

            setProject(data);


            if(data.voice){

                setSelectedVoice({
                    name:data.voice
                });

            }

        }


        loadProject();


    }, [id]),








    async function saveVoice(){

        if(!selectedVoice){

            alert("Choisis une voix avant de sauvegarder 🐉");

            return;

        }  
        console.log("selectedVoice =", selectedVoice);

        await updateVoice(
            project.id,
            selectedVoice
        );


        alert("Voix sauvegardée 🐉");


    }

    async function saveVoice(){

        if(!selectedVoice){

            alert("Choisis une voix avant de sauvegarder 🐉");

            return;

        }


        await updateVoice(

            id,

            {
                voice: selectedVoice.name,

                voiceSettings: {

                    speed,

                    tone

                }

            }

        );


        alert("Voix sauvegardée 🐉");

    }




    return (

        <section className="voices-editor">


            <h1>

                🎙️ Choix de la voix

            </h1>



            <p>

                Projet : {project?.name}

            </p>




            <div className="voices-list">


                {

                    voices.map(voice=>(


                        <VoiceCard

                            key={voice.id}

                            voice={voice}

                            selected={

                                selectedVoice?.id === voice.id

                            }

                            onSelect={setSelectedVoice}

                        />


                    ))

                }


            </div>





            <div className="voice-settings">


                <h2>

                    Réglages

                </h2>



                <label>

                    Vitesse : {speed}

                </label>


                <input

                    type="range"

                    min="0.5"

                    max="2"

                    step="0.1"

                    value={speed}

                    onChange={e=>setSpeed(e.target.value)}

                />





                <label>

                    Tonalité : {tone}

                </label>



                <input

                    type="range"

                    min="0.5"

                    max="2"

                    step="0.1"

                    value={tone}

                    onChange={e=>setTone(e.target.value)}

                />



            </div>




            <button

                className="save-voice-btn"

                onClick={saveVoice}

            >

                💾 Sauvegarder

            </button>


        </section>

    );

}



export default VoicesEditor;