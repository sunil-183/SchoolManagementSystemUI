import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import "./login.css";
import { useEffect } from "react";

function Login() {

    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (token) {
            navigate("/dashboard");
        }
    }, []);
    const [user, setUser] = useState({
        username: "",
        password: "",
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setUser({
            ...user,
            [e.target.name]: e.target.value
        });
    };

    const handleLogin = async () => {
        try {
            var response = await axios.post("https://localhost:7097/api/Auth/login", {
                username: user.username,
                password: user.password
            });
            if (response.status === 200) {
                localStorage.setItem("token", response.data.token);
                localStorage.setItem("fullName", response.data.fullName);

                navigate("/dashboard");
            }
        }
        catch (error) {
            console.error(error);
            alert("Login failed");
        }
    };

    return (
        <>
            <div className="container vh-100 d-flex justify-content-center align-items-center">
                <div className="col-md-4">
                    <div className="card p-4 mb-3 shadow">
                        <h3 className="text-center mb-4">Welcome to School Management System</h3>
                    </div>

                    <div className="mb-3">
                        <input type="text" placeholder="Enter Username" name="username" className="form-control" onChange={handleChange} />
                    </div>
                    <div className="mb-3">
                        <input type="password" placeholder="Enter Password" name="password" className="form-control" onChange={handleChange} />
                    </div>
                    <div className="mb-3">
                        <span>Don't have account? <a href="/register">Register</a></span>
                    </div>
                    <button className="btn btn-primary w-100" onClick={handleLogin}>
                        Login
                    </button>
                </div>
            </div>
        </>
    );
}

export default Login;