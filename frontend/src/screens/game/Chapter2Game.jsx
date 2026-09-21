import room from "../../assets/images/room2.png";
import "../../styles/chapter2Game.css";

import { useEffect, useState, useRef } from "react";
import { Navigate } from "react-router-dom";

import BackButton from "../../components/backButton";
import RotateOverlay from "../../components/rotateOverlay";
import Objective from "../../components/objective";
import Popup from "../../components/popUp";
import DeathScreen from "../../components/deathScreen";

import { useDispatch, useSelector } from "react-redux";

import {
    showPopup,
    hidePopup,
    startTimer,
    showWarning
} from "../../features/game/gameSlice";


// ================= AUDIO =================

import ambientSound from "../../assets/audio/ambient.mp3";
import whisper from "../../assets/audio/whisper.mp3";
import scream from "../../assets/audio/scream.mp3";


// ================= GHOST =================

import ghost1 from "../../assets/images/ghost1.png";
import ghost2 from "../../assets/images/ghost2.png";


export default function Chapter2Game() {

    const dispatch = useDispatch();

    const {
        popup,
        timer,
        warningShown,
        currentChapter
    } = useSelector(state => state.game);


    // =================================================
    // CHAPTER 2 ACCESS CHECK
    // =================================================

    const chapter1Completed = currentChapter >= 2;

    const chapter2Paid =
        localStorage.getItem("chapter2Unlocked") === "true";


    // Agar Chapter 1 complete nahi hai
    // aur Chapter 2 ke liye payment bhi nahi hui
    // to Chapter 2 access nahi milega.

    if (!chapter1Completed && !chapter2Paid) {

        return (
            <Navigate
                to="/chapters"
                replace
            />
        );

    }


    // =================================================
    // LOCAL STATES
    // =================================================

    const [ghostFrame, setGhostFrame] = useState(1);

    const [deathStage, setDeathStage] = useState(0);

    const [showRotate, setShowRotate] = useState(false);


    // =================================================
    // AUDIO REFS
    // =================================================

    const ambientRef = useRef(
        new Audio(ambientSound)
    );

    const whisperRef = useRef(
        new Audio(whisper)
    );

    const screamRef = useRef(
        new Audio(scream)
    );


    // =================================================
    // ROTATE SCREEN CHECK
    // =================================================

    useEffect(() => {

        const checkOrientation = () => {

            const isTouchDevice =
                navigator.maxTouchPoints > 0;

            const isPortrait =
                window.innerHeight > window.innerWidth;

            setShowRotate(
                isTouchDevice && isPortrait
            );

        };


        checkOrientation();


        window.addEventListener(
            "resize",
            checkOrientation
        );

        window.addEventListener(
            "orientationchange",
            checkOrientation
        );


        return () => {

            window.removeEventListener(
                "resize",
                checkOrientation
            );

            window.removeEventListener(
                "orientationchange",
                checkOrientation
            );

        };

    }, []);


    // =================================================
    // PRELOAD SCREAM
    // =================================================

    useEffect(() => {

        screamRef.current.preload = "auto";

        screamRef.current.load();

    }, []);


    // =================================================
    // TIMER
    // =================================================

    useEffect(() => {

        if (showRotate) return;


        const timerId = setInterval(() => {

            dispatch(startTimer());

        }, 1000);


        return () => {

            clearInterval(timerId);

        };

    }, [dispatch, showRotate]);


    // =================================================
    // AMBIENT SOUND
    // =================================================

    useEffect(() => {

        ambientRef.current.loop = true;

        ambientRef.current.volume = 0.7;

        ambientRef.current
            .play()
            .catch(() => {});


        return () => {

            ambientRef.current.pause();

            ambientRef.current.currentTime = 0;

        };

    }, []);


    // =================================================
    // TIMER WARNING + DEATH
    // =================================================

    useEffect(() => {

        // 60 seconds remaining

        if (
            timer === 60 &&
            !warningShown
        ) {

            dispatch(showWarning());

            dispatch(
                showPopup({

                    title: "⚠ SOMETHING IS WATCHING",

                    text:
                        "The candles begin to flicker...\n" +
                        "You feel a presence behind you.",

                    buttonText: "Continue"

                })
            );

        }


        // TIMER FINISHED

        if (timer === 0) {

            whisperRef.current.pause();

            ambientRef.current.pause();

            screamRef.current.pause();

            screamRef.current.currentTime = 0;

            screamRef.current
                .play()
                .catch(() => {});


            setDeathStage(1);


            setTimeout(() => {

                setGhostFrame(2);

            }, 250);


            setTimeout(() => {

                setDeathStage(2);

            }, 2500);

        }

    }, [
        timer,
        warningShown,
        dispatch
    ]);


    // =================================================
    // POPUP HELPER
    // =================================================

    const openPopup = (
        title,
        text,
        image,
        buttonText
    ) => {

        dispatch(
            showPopup({

                title,
                text,
                image,
                buttonText

            })
        );

    };


    // =================================================
    // POPUP ACTION
    // =================================================

    const handlePopupAction = () => {

        dispatch(
            hidePopup()
        );


        if (
            popup.title ===
            "⚠ SOMETHING IS WATCHING"
        ) {

            whisperRef.current.loop = true;

            ambientRef.current.volume = 0.3;

            whisperRef.current.volume = 0.9;

            whisperRef.current
                .play()
                .catch(() => {});

        }

    };


    // =================================================
    // RETURN
    // =================================================

    return (

        <>

            {/* ================= ROTATE OVERLAY ================= */}

            {showRotate && (
                <RotateOverlay />
            )}


            {/* ================= GAME ================= */}

            <div className="game-container">


                {/* ================= BACK BUTTON ================= */}

                <BackButton />


                {/* ================= ROOM ================= */}

                <div
                    className={`room-wrapper ${
                        deathStage > 0
                            ? "death-mode"
                            : ""
                    }`}
                >


                    {/* ================= ROOM IMAGE ================= */}

                    <img
                        src={room}
                        className="room-image"
                        alt="The Ritual Room"
                    />


                    {/* ================= OBJECTIVE ================= */}

                    <Objective
                        timer={timer}
                    />


                    {/* ================= POPUP ================= */}

                    <Popup

                        show={popup.show}

                        title={popup.title}

                        text={popup.text}

                        image={popup.image}

                        buttonText={
                            popup.buttonText
                        }

                        onAction={
                            handlePopupAction
                        }

                    />


                    {/* ================= CHAPTER 2 HOTSPOTS ================= */}

                    {/*
                    
                        Yahan Chapter 2 ke
                        ritual room hotspots
                        baad mein add karenge.

                        Example:

                        <svg
                            className="hotspot-layer"
                            viewBox="0 0 1365 768"
                            preserveAspectRatio="none"
                        >

                            <rect
                                className="svg-hotspot"
                                x="..."
                                y="..."
                                width="..."
                                height="..."
                                onClick={() =>
                                    handleHotspotClick(...)
                                }
                            />

                        </svg>

                    */}


                    {/* ================= DEATH SCREEN ================= */}

                    {deathStage === 2 && (
                        <DeathScreen />
                    )}

                </div>


                {/* ================= GHOST JUMPSCARE ================= */}

                {deathStage === 1 && (

                    <div className="ghost-jumpscare">

                        <img
                            src={
                                ghostFrame === 1
                                    ? ghost1
                                    : ghost2
                            }
                            alt="Ghost"
                            className={
                                ghostFrame === 1
                                    ? "ghost-far"
                                    : "ghost-close"
                            }
                        />

                    </div>

                )}

            </div>

        </>

    );

}