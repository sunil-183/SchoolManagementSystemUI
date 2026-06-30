import { useNavigate, Link, NavLink } from "react-router-dom";

const Header = () => {

    const navigate = useNavigate();

    const logout = () => {
        localStorage.clear();
        navigate("/login");
    };

    return (

        <nav className="bg-primary navbar navbar-expand-lg navbar-dark shadow">
            <div className="container-fluid">
                <Link className="navbar-brand fw-bold" to="/dashboard" style={{fontSize:"30px"}}>School Management System</Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbar">
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbar">
                    <ul className="navbar-nav me-auto">

                        <li className="nav-item">
                            <NavLink className="nav-link" to="/dashboard">
                                Dashboard
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/students">
                                Students
                            </NavLink>
                        </li>
                    </ul>
                    <div className="dropdown">
                        <button
                            className="btn btn-light dropdown-toggle"
                            data-bs-toggle="dropdown">
                            <i className="bi bi-person-circle me-2"></i>
                             Welcome, {localStorage.getItem("fullName")}
                        </button>

                        <ul className="dropdown-menu dropdown-menu-end">
                            <li>
                                <Link className="dropdown-item" to="/profile">
                                    Profile
                                </Link>
                            </li>

                            <li><hr className="dropdown-divider" /></li>
                            <li>
                                <button className="dropdown-item text-danger" onClick={logout}>
                                    Logout
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </nav>

    );
};

export default Header;