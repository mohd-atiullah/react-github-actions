import { Link } from "react-router-dom";
import { getUsers } from "../services/userService";

const AdminDashboard = () => {

    const users = getUsers();

    const totalUsers = users.length;

    const totalAdmins = users.filter(
        (u) => u.role === "ADMIN"
    ).length;

    const totalNormalUsers = users.filter(
        (u) => u.role === "USER"
    ).length;

    return (

        <div className="container mt-4">

            <h2>Admin Dashboard</h2>

            <div className="row mt-4">

                <div className="col-md-4">
                    <div className="card bg-primary text-white p-3">
                        <h5>Total Users</h5>
                        <h2>{totalUsers}</h2>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card bg-success text-white p-3">
                        <h5>Admins</h5>
                        <h2>{totalAdmins}</h2>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card bg-info text-white p-3">
                        <h5>Normal Users</h5>
                        <h2>{totalNormalUsers}</h2>
                    </div>
                </div>

            </div>

            <Link
                to="/users"
                className="btn btn-primary mt-4"
            >
                Manage Users
            </Link>

        </div>
    );
};

export default AdminDashboard;