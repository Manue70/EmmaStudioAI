import "../../styles/scene-card.css";


function SceneCard({ scene, onEdit, onDelete }) {


    return (

        <div className="scene-card">


            <div className="scene-header">


                <h2>
                    🎬 Scène {scene.id}
                </h2>


            </div>



            <div className="scene-content">


                <h3>
                    {scene.title || "Sans titre"}
                </h3>



                <p>
                    {scene.description || "Aucune description"}
                </p>



                <p>
                    ⏱️ Durée : {scene.duration || 0} secondes
                </p>


            </div>




            <div className="scene-actions">


                <button

                    className="edit-scene-btn"

                    onClick={() => onEdit(scene)}

                >

                    ✏️ Modifier

                </button>




                <button

                    className="delete-scene-btn"

                    onClick={() => onDelete(scene.id)}

                >

                    🗑️ Supprimer

                </button>


            </div>



        </div>

    );

}


export default SceneCard;