import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");

    const { login } = useAuth();

    const navigate = useNavigate();

    const handleSubmit = (e) => {

        e.preventDefault();

        const success = login(email, password);

        if (success) {

            const users = JSON.parse(
                localStorage.getItem("users")
            ) || [];

            const loggedUser = users.find(
                (u) => u.email === email
            );

            if (loggedUser.role === "ADMIN") {
                navigate("/admin");
            } else {
                navigate("/dashboard");
            }

        } else {
            setError("Invalid email or password");
        }
    };

    return (

        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-5">

                    <div className="card shadow p-4">

                        <h2 className="text-center mb-4">
                            Login
                        </h2>

                        {error && (
                            <div className="alert alert-danger">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>

                            <div className="mb-3">

                                <label>Email</label>

                                <input
                                    type="email"
                                    className="form-control"
                                    value={email}
                                    onChange={(e) =>
                                        setEmail(e.target.value)
                                    }
                                    required
                                />

                            </div>

                            <div className="mb-3">

                                <label>Password</label>

                                <input
                                    type="password"
                                    className="form-control"
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(e.target.value)
                                    }
                                    required
                                />

                            </div>

                            <button className="btn btn-primary w-100">
                                Login
                            </button>

                        </form>

                        <hr />

                        <small>Admin: admin@gmail.com / admin123</small>
                        <small>User: user@gmail.com / user123</small>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default Login;