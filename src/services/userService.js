const USERS_KEY = "users";

const initialUsers = [
    {
        id: 1,
        name: "Admin",
        email: "admin@gmail.com",
        password: "admin123",
        role: "ADMIN",
        status: "ACTIVE"
    },
    {
        id: 2,
        name: "User",
        email: "user@gmail.com",
        password: "user123",
        role: "USER",
        status: "ACTIVE"
    }
];

export const getUsers = () => {

    const users = localStorage.getItem(USERS_KEY);

    if (!users) {
        localStorage.setItem(USERS_KEY, JSON.stringify(initialUsers));
        return initialUsers;
    }

    return JSON.parse(users);
};

export const addUser = (user) => {

    const users = getUsers();

    const newUser = {
        ...user,
        id: Date.now()
    };

    users.push(newUser);

    localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const updateUser = (id, updatedUser) => {

    const users = getUsers();

    const updatedUsers = users.map((user) =>
        user.id === Number(id)
            ? { ...user, ...updatedUser }
            : user
    );

    localStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));
};

export const deleteUser = (id) => {

    const users = getUsers();

    const filteredUsers = users.filter(
        (user) => user.id !== Number(id)
    );

    localStorage.setItem(USERS_KEY, JSON.stringify(filteredUsers));
};