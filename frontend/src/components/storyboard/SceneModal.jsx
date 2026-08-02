import { useState } from "react";
import "../../styles/scene-modal.css";


function SceneModal({ scene, onClose, onSave }) {


    const [title, setTitle] = useState(
        scene ? scene.title : ""
    );


    const [description, setDescription] = useState(
        scene ? scene.description : ""
    );


    const [duration, setDuration] = useState(
        scene ? scene.duration : 5
    );



    function handleSubmit(e) {

        e.preventDefault();


        const newScene = {

            id: scene ? scene.id : Date.now(),

            title,

            description,

            duration

        };


        onSave(newScene);

    }



    return (

        <div className="scene-modal-overlay">


            <div className="scene-modal">


                <h2>

                    🎬 {scene ? "Modifier la scène" : "Nouvelle scène"}

                </h2>



                <form onSubmit={handleSubmit}>


                    <label>

                        Titre de la scène

                    </label>


                    <input

                        type="text"

                        value={title}

                        onChange={(e)=>setTitle(e.target.value)}

                        placeholder="Ex : Ember découvre la forêt"

                    />




                    <label>

                        Description

                    </label>


                    <textarea

                        value={description}

                        onChange={(e)=>setDescription(e.target.value)}

                        placeholder="Décris ce qui se passe dans cette scène..."

                    />





                    <label>

                        Durée (secondes)

                    </label>


                    <input

                        type="number"

                        value={duration}

                        onChange={(e)=>setDuration(e.target.value)}

                    />





                    <div className="scene-modal-buttons">


                        <button

                            type="button"

                            className="cancel-btn"

                            onClick={onClose}

                        >

                            Annuler

                        </button>




                        <button

                            type="submit"

                            className="save-btn"

                        >

                            💾 Enregistrer

                        </button>


                    </div>


                </form>


            </div>


        </div>

    );

}


export default SceneModal;