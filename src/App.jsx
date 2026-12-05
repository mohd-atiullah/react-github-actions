import { Navigate, Route, Routes } from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import UserList from "./pages/UserList";
import AddUser from "./pages/AddUser";
import EditUser from "./pages/EditUser";
import Profile from "./pages/Profile";

import { useAuth } from "./context/AuthContext";
import { getUsers } from "./services/userService";

const Home = () => {

    const { user } = useAuth();

    if (!user) {
        return <Navigate to="/login" />;
    }

    return user.role === "ADMIN"
        ? <Navigate to="/admin" />
        : <Navigate to="/dashboard" />;
};

const App = () => {

    // Initialize demo users in LocalStorage.
    getUsers();

    return (

        <>

            <Navbar />

            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/login" element={<Login />} />

                {/* Admin Routes */}

                <Route element={
                    <ProtectedRoute allowedRoles={["ADMIN"]} />
                }>

                    <Route
                        path="/admin"
                        element={<AdminDashboard />}
                    />

                    <Route
                        path="/users"
                        element={<UserList />}
                    />

                    <Route
                        path="/users/add"
                        element={<AddUser />}
                    />

                    <Route
                        path="/users/edit/:id"
                        element={<EditUser />}
                    />

                </Route>

                {/* User Routes */}

                <Route element={
                    <ProtectedRoute allowedRoles={["USER"]} />
                }>

                    <Route
                        path="/dashboard"
                        element={<UserDashboard />}
                    />

                    <Route
                        path="/profile"
                        element={<Profile />}
                    />

                </Route>

            </Routes>

        </>
    );
};

export default App;