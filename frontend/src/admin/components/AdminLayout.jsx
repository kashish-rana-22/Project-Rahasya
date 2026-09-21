import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { useState } from "react";
import "../styles/layout.css";

const AdminLayout = () => {

    const [showSidebar, setShowSidebar] = useState(false);

    const location = useLocation();

    let title = "";

    if (location.pathname === "/admin/dashboard")
        title = "Hi Admin !";

    return (

        <div className="admin-container">

            <Sidebar
                show={showSidebar}
                handleClose={() => setShowSidebar(false)}
            />

            <div className="main-content">

                <Navbar
                    title={title}
                    toggleSidebar={() => setShowSidebar(true)}
                />

                <div className="page-content">
                    <Outlet />
                </div>

            </div>

        </div>

    )

}

export default AdminLayout;