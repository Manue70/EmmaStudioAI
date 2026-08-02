import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import { getProject, updateStoryboard } from "../api/projectsApi";

import SceneCard from "../components/storyboard/SceneCard";
import SceneModal from "../components/storyboard/SceneModal";

import "../styles/storyboard-editor.css";


function StoryboardEditor() {


    const { id } = useParams();


    const [project, setProject] = useState(null);


    const [scenes, setScenes] = useState([]);



    useEffect(() => {


        async function loadProject(){


            const data = await getProject(id);


            setProject(data);


            setScenes(data.storyboard || []);


        }


        loadProject();


    }, [id]);



    const [isModalOpen, setIsModalOpen] = useState(false);



    const [selectedScene, setSelectedScene] = useState(null);





    if (!project) {

        return (

            <section>

                <h1>
                    Projet introuvable
                </h1>

            </section>

        );

    }

        async function saveScenes(updatedScenes){

            setScenes(updatedScenes);


            await updateStoryboard(
                id,
                updatedScenes
            );

        }





    function addScene(scene) {


        const updatedScenes = [

            ...scenes,

            scene

        ];


        saveScenes(updatedScenes);


        setIsModalOpen(false);


    }





    function editScene(scene) {


        setSelectedScene(scene);

        setIsModalOpen(true);


    }





    function updateScene(scene) {


        const updatedScenes = scenes.map((item)=>{


            if(item.id === scene.id){

                return scene;

            }


            return item;


        });



        saveScenes(updatedScenes);


        setSelectedScene(null);

        setIsModalOpen(false);


    }





    function deleteScene(sceneId){


        const updatedScenes = scenes.filter(

            (scene)=>scene.id !== sceneId

        );


        saveScenes(updatedScenes);


    }






    return (

        <section className="storyboard-editor">


            <div className="storyboard-header">


                <div>

                    <h1>
                        🖼️ Storyboard
                    </h1>


                    <p>
                        Projet : {project.name}
                    </p>


                </div>



                <button

                    className="add-scene-btn"

                    onClick={()=>{

                        setSelectedScene(null);

                        setIsModalOpen(true);

                    }}

                >

                    + Ajouter une scène

                </button>


            </div>





            <div className="scenes-list">


                {

                    scenes.length === 0 &&

                    <div className="empty-scenes">

                        🎬

                        <h2>
                            Aucune scène
                        </h2>


                        <p>
                            Commence à construire ton storyboard avec Ember 🐉
                        </p>


                    </div>


                }





                {

                    scenes.map((scene)=>(


                        <SceneCard

                            key={scene.id}

                            scene={scene}

                            onEdit={editScene}

                            onDelete={deleteScene}

                        />


                    ))

                }


            </div>





            {

                isModalOpen &&

                <SceneModal

                    scene={selectedScene}

                    onClose={()=>{

                        setIsModalOpen(false);

                        setSelectedScene(null);

                    }}

                    onSave={

                        selectedScene

                        ?

                        updateScene

                        :

                        addScene

                    }

                />

            }


        </section>

    );



}

export default StoryboardEditor;