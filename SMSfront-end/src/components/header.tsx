import { useNavigate } from "react-router-dom";

const Header = () => {

    const navigate = useNavigate();

    const logout = () => {
        localStorage.clear();
        navigate("/login");
    };

    return (

        <nav className="navbar navbar-dark bg-primary px-4">

            <h4 className="text-white m-0">
                School Management System
            </h4>

            <div>

                <span className="text-white me-3">
                    Welcome, {localStorage.getItem("fullName")}
                </span>

                <button
                    className="btn btn-light"
                    onClick={logout}
                >
                    Logout
                </button>

            </div>

        </nav>

    );
};

export default Header;