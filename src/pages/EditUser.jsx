import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    getUsers,
    updateUser
} from "../services/userService";

const EditUser = () => {

    const { id } = useParams();

    const navigate = useNavigate();

    const [user, setUser] = useState({
        name: "",
        email: "",
        password: "",
        role: "USER",
        status: "ACTIVE"
    });

    useEffect(() => {

        const existingUser = getUsers().find(
            (u) => u.id === Number(id)
        );

        if (existingUser) {
            setUser(existingUser);
        }

    }, [id]);

    const handleChange = (e) => {

        setUser({
            ...user,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {

        e.preventDefault();

        updateUser(id, user);

        alert("User updated successfully");

        navigate("/users");
    };

    return (

        <div className="container mt-4">

            <div className="card shadow p-4">

                <h2>Edit User</h2>

                <form onSubmit={handleSubmit}>

                    <input
                        className="form-control mb-3"
                        name="name"
                        value={user.name}
                        onChange={handleChange}
                        required
                    />

                    <input
                        className="form-control mb-3"
                        type="email"
                        name="email"
                        value={user.email}
                        onChange={handleChange}
                        required
                    />

                    <input
                        className="form-control mb-3"
                        type="password"
                        name="password"
                        value={user.password}
                        onChange={handleChange}
                        required
                    />

                    <select
                        className="form-select mb-3"
                        name="role"
                        value={user.role}
                        onChange={handleChange}
                    >
                        <option value="USER">USER</option>
                        <option value="ADMIN">ADMIN</option>
                    </select>

                    <select
                        className="form-select mb-3"
                        name="status"
                        value={user.status}
                        onChange={handleChange}
                    >
                        <option value="ACTIVE">ACTIVE</option>
                        <option value="INACTIVE">INACTIVE</option>
                    </select>

                    <button className="btn btn-primary">
                        Update User
                    </button>

                </form>

            </div>

        </div>
    );
};

export default EditUser;