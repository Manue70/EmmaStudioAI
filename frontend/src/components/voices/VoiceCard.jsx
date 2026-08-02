import "../../styles/voice-card.css";


function VoiceCard({ voice, selected, onSelect }) {


    return (

        <div

            className={
                selected
                ? "voice-card selected"
                : "voice-card"
            }

            onClick={() => onSelect(voice)}

        >


            <div className="voice-icon">

                🎙️

            </div>



            <h3>

                {voice.name}

            </h3>



            <p>

                {voice.description}

            </p>


        </div>

    );

}


export default VoiceCard;