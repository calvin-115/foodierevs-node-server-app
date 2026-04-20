import * as dao from "./dao.js";

export default function UserRoutes(app) {
    const register = async (req, res) => {
        const { username } = req.body;
        const existingUser = await dao.findUserByUsername(username);
        if (existingUser) {
            return res.status(400).json({ message: "Username already taken" });
        }
        const newUser = await dao.createUser(req.body);
        req.session["currentUser"] = newUser;
        res.json(newUser);
    };

    const login = async (req, res) => {
        const { username, password } = req.body;
        const user = await dao.findUserByCredentials(username, password);
        if (!user) {
            return res.status(401).json({ message: "Invalid credentials" });
        }
        req.session["currentUser"] = user;
        res.json(user);
    };

    const logout = async (req, res) => {
        req.session.destroy();
        res.sendStatus(200);
    };

    const profile = async (req, res) => {
        const currentUser = req.session["currentUser"];
        if (!currentUser) {
            return res.status(401).json({ message: "Not logged in" });
        }
        res.json(currentUser);
    };

    const updateProfile = async (req, res) => {
        const currentUser = req.session["currentUser"];
        if (!currentUser) {
            return res.status(401).json({ message: "Not logged in" });
        }
        const { _id } = currentUser;
        await dao.updateUser(_id, req.body);
        const updatedUser = await dao.findUserById(_id);
        req.session["currentUser"] = updatedUser;
        res.json(updatedUser);
    };

    const findUserById = async (req, res) => {
        const user = await dao.findUserById(req.params.userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        const { password, email, phone, ...publicProfile } = user.toObject();
        const currentUser = req.session["currentUser"];
        if (currentUser && currentUser._id.toString() === user._id.toString()) {
            res.json(user);
        } else {
            res.json(publicProfile);
        }
    };

    const findAllUsers = async (req, res) => {
        const { role } = req.query;
        if (role) {
            const users = await dao.findUsersByRole(role);
            res.json(users);
        } else {
            const users = await dao.findAllUsers();
            res.json(users);
        }
    };

    const deleteUser = async (req, res) => {
        const currentUser = req.session["currentUser"];
        if (!currentUser || currentUser.role !== "ADMIN") {
            return res.status(403).json({ message: "Not authorized" });
        }
        await dao.deleteUser(req.params.userId);
        res.sendStatus(200);
    };

    app.post("/api/users/register", register);
    app.post("/api/users/login", login);
    app.post("/api/users/logout", logout);
    app.get("/api/users/profile", profile);
    app.put("/api/users/profile", updateProfile);
    app.get("/api/users/:userId", findUserById);
    app.get("/api/users", findAllUsers);
    app.delete("/api/users/:userId", deleteUser);
}