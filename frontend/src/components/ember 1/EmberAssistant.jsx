/*
======================================
VERSION 1 - 02/08/2026

Première ébauche d'Ember.
Conservée uniquement pour mémoire.

======================================


import "./EmberAssistant.css";
import ember from "../../assets/images/Ember_seul.png";
import { useState, useEffect } from "react";


function EmberAssistant() {


    const [happy, setHappy] = useState(false);

    const [look, setLook] = useState({
        x:0,
        y:0
    });


    useEffect(() => {


        function moveEyes(e){


            const x = (e.clientX / window.innerWidth - 0.5) * 10;

            const y = (e.clientY / window.innerHeight - 0.5) * 10;


            setLook({

                x,

                y

            });


        }


        window.addEventListener(
            "mousemove",
            moveEyes
        );


        return () => {

            window.removeEventListener(
                "mousemove",
                moveEyes
            );

        };


    },[]);



    return (

        <div className="ember-container">


            <div className="speech-bubble">

                Bonjour ! Je suis Ember 🐉

            </div>



            <img

                src={ember}

                alt="Ember"

                style={{
                    transform:
                    `translate(${look.x}px, ${look.y}px)`
                }}

                className={
                    happy 
                    ? "ember happy" 
                    : "ember"
                }


                onMouseEnter={() => setHappy(true)}

                onMouseLeave={() => setHappy(false)}

            />


        </div>

    );

}


export default EmberAssistant;

*/