import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {

    const location = useLocation();

    return (

        <div
            className="bg-dark text-white p-3"
            style={{ width: "150px", minHeight: "100%" }}
        >

            <h5 className="mb-4">Menu</h5>

            <ul className="nav flex-column">

                <li className="nav-item">

                    <Link
                        className={`nav-link text-white ${
                            location.pathname === "/dashboard" ? "bg-primary rounded" : ""
                        }`}
                        to="/dashboard"
                    >
                        Dashboard
                    </Link>

                </li>

                <li className="nav-item mt-2">

                    <Link
                        className={`nav-link text-white ${
                            location.pathname === "/students" ? "bg-primary rounded" : ""
                        }`}
                        to="/students"
                    >
                        Students
                    </Link>

                </li>

                <li className="nav-item mt-2">

                    <Link
                        className={`nav-link text-white ${
                            location.pathname === "/teachers" ? "bg-primary rounded" : ""
                        }`}
                        to="/teachers"
                    >
                        Teachers
                    </Link>

                </li>

            </ul>

        </div>

    );
};

export default Sidebar;