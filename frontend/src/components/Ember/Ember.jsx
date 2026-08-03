import { motion } from "framer-motion";
import "./Ember.css";

import Body from "./assets/Ember_body.png";
import Head from "./assets/Ember_head.png";

import WingLeft from "./assets/Ember_wing_left.png";
import WingRight from "./assets/Ember_wing_right.png";

import Tail from "./assets/Ember_tail.png";

import EyeLeft from "./assets/Ember_eye_left.png";
import EyeRight from "./assets/Ember_eye_right.png";

import Fire from "./assets/Ember_fire.png";

export default function Ember() {

    return (
    <motion.div
        className="ember"

        initial={{
            opacity: 0,
            scale: 0.95,
            y: 20
        }}

        animate={{
            opacity: 1,
            y: [0, -4, 0],
            scale: [1, 1.020, 1]
        }}

        transition={{
            opacity: {
                duration: 0.8
            },
            y: {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
            },
            scale: {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
            }
        }}
    >
    <motion.img
                    src={Tail}
                    className="ember-part tail"
                    alt=""
                />

                <motion.img
                    src={WingLeft}
                    className="ember-part wing-left"
                    alt=""
                />

                <motion.img
                    src={WingRight}
                    className="ember-part wing-right"
                    alt=""
                />

                <motion.img
                    src={Body}
                    className="ember-part body"
                    alt="Ember"
                />

                <motion.img
                    src={Head}
                    className="ember-part head"
                    alt=""
                />

                <motion.img
                    src={EyeLeft}
                    className="ember-part eye-left"
                                    animate={{
                        scaleY: [1, 1, 1, 0.05, 1]
                    }}

                    transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut",
                        times: [0, 0.75, 0.8, 0.82, 1]
                    }}
                />

                <motion.img
                    src={EyeRight}
                    className="ember-part eye-right"
                    animate={{
                        scaleY: [1, 1, 1, 0.05, 1]
                    }}

                    transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut",
                        times: [0, 0.75, 0.8, 0.82, 1]
                    }}
                />

                <motion.img
                    src={Fire}
                    className="ember-part fire"
                    alt=""
                />
            

        </motion.div>
    );

}