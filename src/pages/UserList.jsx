import { useState } from "react";
import { Link } from "react-router-dom";
import {
    getUsers,
    deleteUser
} from "../services/userService";

const UserList = () => {

    const [users, setUsers] = useState(getUsers());

    const handleDelete = (id) => {

        if (window.confirm("Are you sure?")) {

            deleteUser(id);

            setUsers(getUsers());
        }
    };

    return (

        <div className="container mt-4">

            <h2>Manage Users</h2>

            <Link
                to="/users/add"
                className="btn btn-success mb-3"
            >
                Add New User
            </Link>

            <table className="table table-bordered table-striped">

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>

                    {users.map((user) => (

                        <tr key={user.id}>

                            <td>{user.id}</td>

                            <td>{user.name}</td>

                            <td>{user.email}</td>

                            <td>{user.role}</td>

                            <td>

                                <Link
                                    to={`/users/edit/${user.id}`}
                                    className="btn btn-warning btn-sm me-2"
                                >
                                    Edit
                                </Link>

                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() => handleDelete(user.id)}
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
};

export default UserList;