import "../../styles/rotateOverlay.css";
import { FaHeadphones, FaMobileAlt } from "react-icons/fa";
import { MdScreenRotationAlt } from "react-icons/md";

const RotateOverlay = () => {
  return (
    <div className="rotate-overlay">

      <div className="overlay-card">

        <h1>BEST EXPERIENCE</h1>

        <div className="overlay-icons">

          <div className="icon-box">
            <FaHeadphones className="icon" />
            <h3>USE HEADPHONES</h3>
            <p>For the best horror experience</p>
          </div>

          <div className="divider"></div>

          <div className="icon-box">
            <MdScreenRotationAlt className="icon rotate" />
            <h3>ROTATE DEVICE</h3>
            <p>Please rotate your device to Landscape Mode</p>
          </div>

        </div>

        <div className="overlay-footer">
          For the ultimate immersive experience
        </div>

      </div>

    </div>
  );
};

export default RotateOverlay;