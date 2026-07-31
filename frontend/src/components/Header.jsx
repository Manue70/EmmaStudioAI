import React, { useState } from "react";
import Ember from "../assets/images/Ember.png";
import "../styles/header.css";


function Header() {

    const [openMenu, setOpenMenu] = useState(false);


    return (

        <header className="header">

            
            {/* Menu droite */}
            <div className="header-right">

                <button
                    className="account-button"
                    onClick={() => setOpenMenu(!openMenu)}
                >
                    ⚙️
                </button>


                {openMenu && (

                    <div className="dropdown">

                        <button>
                            🚪 Déconnexion
                        </button>

                    </div>

                )}
            </div>



            {/* Logo central */}
            <div className="header-logo">

                <h1>
                     Emma Studio AI
                </h1>

                <p>
                    Assistant intelligent de création vidéo
                </p>

            </div>



            {/* Mascotte gauche */}
            <div className="header-left">

                <img 
                    src={Ember}
                    alt="Ember le dragon"
                    className="header-ember"
                />

            </div>


        </header>

    );

}


export default Header;