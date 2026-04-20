import * as dao from "./dao.js";

export default function FollowRoutes(app) {
    const followUser = async (req, res) => {
        const currentUser = req.session["currentUser"];
        if (!currentUser) {
            return res.status(401).json({ message: "Must be logged in" });
        }
        const existing = await dao.isFollowing(currentUser._id, req.params.userId);
        if (existing) {
            return res.status(400).json({ message: "Already following" });
        }
        const follow = await dao.followUser(currentUser._id, req.params.userId);
        res.json(follow);
    };

    const unfollowUser = async (req, res) => {
        const currentUser = req.session["currentUser"];
        if (!currentUser) {
            return res.status(401).json({ message: "Must be logged in" });
        }
        await dao.unfollowUser(currentUser._id, req.params.userId);
        res.sendStatus(200);
    };

    const findFollowers = async (req, res) => {
        const followers = await dao.findFollowers(req.params.userId);
        res.json(followers);
    };

    const findFollowing = async (req, res) => {
        const following = await dao.findFollowing(req.params.userId);
        res.json(following);
    };

    app.post("/api/follows/:userId", followUser);
    app.delete("/api/follows/:userId", unfollowUser);
    app.get("/api/follows/:userId/followers", findFollowers);
    app.get("/api/follows/:userId/following", findFollowing);
}