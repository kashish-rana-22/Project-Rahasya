import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "../../styles/backButton.css";

const BackButton = ({ path = -1 }) => {
    const navigate = useNavigate();

    return (
        <button
            className="back-btn"
            onClick={() => navigate(path)}
        >
            <FaArrowLeft />
        </button>
    );
};

export default BackButton;