import { FaTachometerAlt, FaUsers, FaBookOpen, FaPuzzlePiece, FaCommentDots, FaCog, FaSignOutAlt } from "react-icons/fa";
import "../styles/sidebar.css";
import { Offcanvas } from "react-bootstrap";
import { Navigate, NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";
const Sidebar = ({ show, handleClose }) => {
  const navigate = useNavigate()
  return (
    <>
      <aside className="sidebar glass">

        <div className="logo-area">
          <h2 className="logo">RAHASYA</h2>
          <p>ADMIN PANEL</p>
        </div>

        <nav className="nav flex-column">

          <NavLink to="/admin/dashboard" className="menu-link">
            <FaTachometerAlt />
            Dashboard
          </NavLink>

          <NavLink to="/admin/players" className="menu-link">
            <FaUsers />
            Players
          </NavLink>

          <NavLink to="/admin/chapters" className="menu-link">
            <FaBookOpen />
            Chapters
          </NavLink>

          <NavLink to="/admin/feedbacks" className="menu-link">
            <FaCommentDots />
            Feedback
          </NavLink>

          <NavLink to="/admin/system-info" className="menu-link">
            <FaCog />
            System Info
          </NavLink>

        </nav>

        <button className="logout-btn" onClick={() => {
          localStorage.removeItem("token")
          navigate('/login')
        }}>
          <FaSignOutAlt />
          Logout
        </button>

      </aside>

      <Offcanvas
        show={show}
        onHide={handleClose}
        placement="start"
        className="sidebar mobile-sidebar"
      >

        <Offcanvas.Body>

          <nav className="nav flex-column">

            <NavLink to="/admin/dashboard" className="menu-link" onClick={handleClose}>
              <FaTachometerAlt />
              Dashboard
            </NavLink>

            <NavLink to="/admin/players" className="menu-link" onClick={handleClose}>
              <FaUsers />
              Players
            </NavLink>

            <NavLink to="/admin/chapters" className="menu-link" onClick={handleClose}>
              <FaBookOpen />
              Chapters
            </NavLink>

            <NavLink to="/admin/feedbacks" className="menu-link" onClick={handleClose}>
              <FaCommentDots />
              Feedback
            </NavLink>

            <NavLink to="/admin/system-info" className="menu-link" onClick={handleClose}>
              <FaCog />
              System Info
            </NavLink>

          </nav>

        </Offcanvas.Body>

      </Offcanvas>

    </>
  );
};

export default Sidebar;