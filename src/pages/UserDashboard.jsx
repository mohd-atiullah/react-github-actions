import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const UserDashboard = () => {

    const { user } = useAuth();

    return (

        <div className="container mt-5">

            <div className="card shadow p-4">

                <h2>User Dashboard</h2>

                <h4>Welcome, {user.name}</h4>

                <p>Email: {user.email}</p>

                <p>Role: {user.role}</p>

                <Link
                    to="/profile"
                    className="btn btn-primary"
                >
                    Edit Profile
                </Link>

            </div>

        </div>
    );
};

export default UserDashboard;