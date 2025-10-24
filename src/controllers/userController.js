import User from "../models/user.js";
export const getAllUsers = async (req, res) => {
  try {
    const { name, created_after, limit } = req.query;
    const users = await User.getAll({ name, created_after, limit });
    const sanitizedUsers = users.map((u) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      profileImage: u.profile_image,
      createdAt: u.created_at,
    }));
    await User.logAction(req.user.id, "VIEW_ALL_USERS");
    res.status(200).json({
      status: 200,
      count: sanitizedUsers.length,
      data: sanitizedUsers,
    });
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ status: 500, message: error.message });
  }
};
export const getProfile = async (req, res) => {
  try {
    const { id, name, email, profile_image } = req.user;
    await User.logAction(id, "VIEW_PROFILE");
    res.status(200).json({ id, name, email, profile_image });
  } catch (error) {
    console.error("Error fetching profile:", error);
    res.status(500).json({ status: 500, message: error.message });
  }
};
export const getAllProfiles = async (req, res) => {
  try {
    const users = await User.getUsersWithProfileImage();
    const sanitized = users.map((u) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      profileImage: u.profile_image,
      createdAt: u.created_at,
    }));
    await User.logAction(req.user.id, "VIEW_PROFILES");
    res.status(200).json({
      status: 200,
      count: sanitized.length,
      data: sanitized,
    });
  } catch (error) {
    console.error("Error fetching profiles:", error);
    res.status(500).json({ status: 500, message: error.message });
  }
};
