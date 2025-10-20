import User from "../models/user.js";

export const getAllUsers = (req, res) => {
  const users = User.getAllUsers();
  console.log("All users fetched:", users);

  const sanitizedUsers = users.map((u) => ({
    id: u.id,
    name: u.name,
    email: u.email,
    profileImage: u.profileImage,
  }));

  res.json(sanitizedUsers);
};

export const getProfile = (req, res) => {
  console.log("Profile fetched for user:", req.user);
  const { id, name, email, profileImage } = req.user;
  res.json({ id, name, email, profileImage });
};
