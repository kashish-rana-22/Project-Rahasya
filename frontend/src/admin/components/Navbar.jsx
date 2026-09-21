import "../styles/navbar.css";
import { FaBell, FaUserCircle, FaBars } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Navbar = ({ title, toggleSidebar }) => {
  const navigate = useNavigate();

  return (
    <div className="navbar">
      <div className="leftNav">
        <button className="menu-btn d-lg-none" onClick={toggleSidebar}>
          <FaBars />
        </button>

        <h2>{title}</h2>
      </div>

      <div className="rightNav">
        <FaBell className="icon" />

        <div
          className="adminProfile"
          onClick={() => navigate("/admin/profile")}
          style={{ cursor: "pointer" }}
        >
          <FaUserCircle className="icon" />
          <span>Admin</span>
        </div>
      </div>
    </div>
  );
};

export default Navbar;