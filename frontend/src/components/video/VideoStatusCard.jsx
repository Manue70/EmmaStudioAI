import "../../styles/video-status-card.css";


function VideoStatusCard({ icon, title, status, description }) {


    return (

        <div className="video-status-card">


            <div className="video-status-icon">

                {icon}

            </div>



            <div>

                <h3>

                    {title}

                </h3>


                <p>

                    {description}

                </p>


                <span>

                    {status}

                </span>

            </div>


        </div>

    );

}


export default VideoStatusCard;