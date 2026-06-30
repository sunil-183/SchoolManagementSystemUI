import { useState } from "react";
import axios from "axios";


function Register() {

    const [user, setUser] = useState({
        fullname: "",
        username: "",
        password: "",
        email: "",
        confirmPassword: "",
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setUser({
            ...user,
            [e.target.name]: e.target.value
        });
    };

    const register = async() =>{
        if(user.password !== user.confirmPassword){
            alert("Passwords do not match");
            return;
        }
        try {
            const response = await axios.post("https://localhost:7097/api/Auth/register", user);
            console.log(response.data);
            alert("Registration successful");
            window.location.href = "/login";
        }
        catch (error) {
            console.error(error);
            alert("Registration failed");
        }
    }

    return (
        <>
            <div className="container vh-100 d-flex justify-content-center align-items-center">
                <div className="col-md-4">
                    <div className="card p-4 mb-3 shadow">
                        <h3 className="text-center mb-4">Register yourself</h3>
                    </div>
                    <div className="mb-3">
                        <input type="text" placeholder="Full Name" name="fullname" className="form-control"  onChange={handleChange} />
                    </div>
                    <div className="mb-3">
                        <input type="text" placeholder="Username" name="username" className="form-control"  onChange={handleChange} />
                    </div>
                    <div className="mb-3">
                        <input type="text" placeholder="Email" name="email" className="form-control"  onChange={handleChange} />
                    </div>
                     <div className="mb-3">
                        <input type="password" placeholder="Password" name="password" className="form-control"  onChange={handleChange} />
                    </div>
                     <div className="mb-3">
                        <input type="password" placeholder="Confirm Password" name="confirmPassword" className="form-control"  onChange={handleChange} />
                    </div>
                    <button className="btn btn-primary w-100" onClick={register}>
                        Register
                    </button>
                </div>
            </div>
        </>

    )
};

export default Register;