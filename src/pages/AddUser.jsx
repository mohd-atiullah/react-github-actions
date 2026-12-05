import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addUser } from "../services/userService";

const AddUser = () => {

    const navigate = useNavigate();

    const [user, setUser] = useState({
        name: "",
        email: "",
        password: "",
        role: "USER",
        status: "ACTIVE"
    });

    const handleChange = (e) => {

        setUser({
            ...user,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {

        e.preventDefault();

        addUser(user);

        alert("User added successfully");

        navigate("/users");
    };

    return (

        <div className="container mt-4">

            <div className="card p-4 shadow">

                <h2>Add User</h2>

                <form onSubmit={handleSubmit}>

                    <input
                        className="form-control mb-3"
                        name="name"
                        placeholder="Enter Name"
                        value={user.name}
                        onChange={handleChange}
                        required
                    />

                    <input
                        className="form-control mb-3"
                        type="email"
                        name="email"
                        placeholder="Enter Email"
                        value={user.email}
                        onChange={handleChange}
                        required
                    />

                    <input
                        className="form-control mb-3"
                        type="password"
                        name="password"
                        placeholder="Enter Password"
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

                    <button className="btn btn-success">
                        Save User
                    </button>

                </form>

            </div>

        </div>
    );
};

export default AddUser;