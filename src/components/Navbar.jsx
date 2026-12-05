import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {

    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav className="navbar navbar-dark bg-dark px-4">

            <Link className="navbar-brand" to="/">
                Role Based App
            </Link>

            {user && (
                <div className="d-flex align-items-center gap-3">

                    {user.role === "ADMIN" ? (
                        <Link to="/admin" className="text-white">
                            Admin Dashboard
                        </Link>
                    ) : (
                        <Link to="/dashboard" className="text-white">
                            User Dashboard
                        </Link>
                    )}

                    <span className="text-white">
                        {user.name}
                    </span>

                    <button
                        className="btn btn-danger btn-sm"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>

                </div>
            )}

        </nav>
    );
};

export default Navbar;