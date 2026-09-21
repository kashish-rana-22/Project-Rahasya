import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Modal, Button } from "react-bootstrap";
import { loadGame } from "../../api/gameApi";
import { loadGameState } from "../../features/game/gameSlice";

import "../../styles/ChapterScreen.css";
import PaymentModal from "../../components/paymentModal";
import chapter1Img from "../../assets/images/room1.png";
import chapter2Img from "../../assets/images/room2.png";

import BackButton from "../../components/BackButton";

const ChaptersScreen = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [showUnlockModal, setShowUnlockModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  useEffect(() => {
    const fetchGameProgress = async () => {
      try {
        const data = await loadGame();

        console.log("GAME PROGRESS FROM DB:", data);

        dispatch(
          loadGameState(data)
        );

      } catch (error) {
        console.log("Failed to load game progress:", error);
      }
    };

    fetchGameProgress();
  }, [dispatch]);
  const currentChapter = useSelector(
    (state) => state.game.currentChapter
  );
  const unlockedChapters = useSelector(
    (state) => state.game.unlockedChapters
  );


  const chapter1Completed = currentChapter >= 2;
  console.log("current ", currentChapter);
  console.log("chapter 1 completed ", chapter1Completed);

  const handleChapter1 = () => {
    navigate("/chapter1");
  };

  const handleChapter2 = () => {
    if (unlockedChapters.includes(2)) {
    navigate("/chapter2");
    return;
}
    setShowUnlockModal(true);
  };

  const handleCompleteChapter1 = () => {
    setShowUnlockModal(false);
    navigate("/chapter1");
  };

  const handlePayment = () => {
    setShowUnlockModal(false);

    setShowPaymentModal(true)
  };

  return (
    <div className="chapters-screen">

      <div className="chapters-overlay"></div>

      <div className="chapters-container">


        <div className="chapters-title">
          <h1>CHAPTERS</h1>
          <p>Choose your chapter</p>
        </div>


        <div className="chapters-cards">

          <div
            className="game-chapter-card unlocked"
            onClick={handleChapter1}
          >

            <div className="chapter-image-wrapper">

              <img
                src={chapter1Img}
                alt="The Abandoned Room"
              />

              <div className="image-overlay"></div>

              <div className="chapter-number">
                CHAPTER 01
              </div>

            </div>

            <div className="chapter-card-content">
              <h2>The Abandoned Room</h2>
            </div>

          </div>


          <div
            className={`game-chapter-card ${unlockedChapters.includes(2)
              ? "unlocked"
              : "locked"
              }`}
            onClick={handleChapter2}
          >

            <div className="chapter-image-wrapper">

              <img
                src={chapter2Img}
                alt="The Ritual Room"
              />

              <div className="image-overlay"></div>


              {!unlockedChapters.includes(2) && (
                <div className="lock-overlay">

                  <div className="lock-icon">
                    🔒
                  </div>

                  <span>LOCKED</span>

                </div>
              )}


              <div className="chapter-number">
                CHAPTER 02
              </div>

            </div>


            <div className="chapter-card-content">

              <h2>The Ritual Room</h2>

            </div>

          </div>

        </div>


        <div className="chapters-back">
          <BackButton />
        </div>

      </div>


      <Modal
        show={showUnlockModal}
        onHide={() => setShowUnlockModal(false)}
        centered
      >

        <Modal.Header closeButton>
          <Modal.Title>
            Chapter 2 Locked
          </Modal.Title>
        </Modal.Header>


        <Modal.Body>

          <p>
            You haven't completed Chapter 1 yet.
          </p>

          <p>
            You can either complete Chapter 1 first
            or unlock Chapter 2 by making a payment.
          </p>

        </Modal.Body>


        <Modal.Footer>

          <Button
            variant="secondary"
            onClick={() => setShowUnlockModal(false)}
          >
            Cancel
          </Button>


          <Button
            variant="secondary"
            onClick={handleCompleteChapter1}
          >
            Complete Chapter 1
          </Button>


          <Button
            variant="danger"
            onClick={handlePayment}
          >
            Unlock with Payment
          </Button>

        </Modal.Footer>

      </Modal>
      <PaymentModal
        show={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        onPaymentSuccess={() => {
          setShowPaymentModal(false);
          navigate("/chapter2");
        }}
      />

    </div>
  );
};

export default ChaptersScreen;