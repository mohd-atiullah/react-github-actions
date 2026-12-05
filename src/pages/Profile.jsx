import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { updateUser } from "../services/userService";

const Profile = () => {

    const { user } = useAuth();

    const [name, setName] = useState(user.name);
    const [email, setEmail] = useState(user.email);

    const handleSubmit = (e) => {

        e.preventDefault();

        const updatedUser = {
            ...user,
            name,
            email
        };

        updateUser(user.id, updatedUser);

        localStorage.setItem(
            "user",
            JSON.stringify(updatedUser)
        );

        alert("Profile updated successfully");

        window.location.reload();
    };

    return (

        <div className="container mt-4">

            <div className="card shadow p-4">

                <h2>My Profile</h2>

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">

                        <label>Name</label>

                        <input
                            className="form-control"
                            value={name}
                            onChange={(e) =>
                                setName(e.target.value)
                            }
                            required
                        />

                    </div>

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

                    <button className="btn btn-primary">
                        Update Profile
                    </button>

                </form>

            </div>

        </div>
    );
};

export default Profile;