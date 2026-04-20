import model from "./model.js";

export const followUser = (followerId, followingId) =>
    model.create({ follower: followerId, following: followingId });

export const unfollowUser = (followerId, followingId) =>
    model.deleteOne({ follower: followerId, following: followingId });

export const findFollowers = (userId) =>
    model.find({ following: userId }).populate("follower", "firstName lastName username role");

export const findFollowing = (userId) =>
    model.find({ follower: userId }).populate("following", "firstName lastName username role");

export const isFollowing = (followerId, followingId) =>
    model.findOne({ follower: followerId, following: followingId });