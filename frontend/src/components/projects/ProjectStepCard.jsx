import { useNavigate } from "react-router-dom";


function ProjectStepCard({ icon, title, description, path }) {


    const navigate = useNavigate();



    return (

        <div className="project-step-card">


            <div className="step-icon">

                {icon}

            </div>



            <h3>

                {title}

            </h3>



            <p>

                {description}

            </p>



            <button

                onClick={() => navigate(path)}

            >

                Ouvrir

            </button>


        </div>

    );

}


export default ProjectStepCard;