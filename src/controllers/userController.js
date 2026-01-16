import User from "../models/user.js";

const getFullBaseUrl = () => {
  const base = process.env.BASE_URL?.replace(/\/$/, "") || "http://localhost";
  const port = process.env.PORT || 8000;
  return `${base}:${port}`;
};

export const getAllUsers = async (req, res) => {
  try {
    const { name, created_after, limit } = req.query;
    const users = await User.getAll({ name, created_after, limit });

    const fullBaseUrl = getFullBaseUrl();

    const sanitizedUsers = users.map((u) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      profileImage: u.profile_image
        ? `${fullBaseUrl}/api/v1/user-image/${u.id}`
        : null,
      createdAt: u.created_at,
    }));

    await User.logAction(req.user.id, "VIEW_ALL_USERS");

    res.status(200).json({
      status: 200,
      count: sanitizedUsers.length,
      data: sanitizedUsers,
    });
  } catch (error) {
    req.logger.error(`Error fetching users: ${error.message}`);
    res.status(500).json({ status: 500, message: error.message });
  }
};

export const getProfile = async (req, res) => {
  try {
    const { id, name, email, profile_image } = req.user;

    const fullBaseUrl = getFullBaseUrl();

    await User.logAction(id, "VIEW_PROFILE");

    res.status(200).json({
      id,
      name,
      email,
      hasProfileImage: !!profile_image,
      profileImage: profile_image
        ? `${fullBaseUrl}/api/v1/user-image/${id}`
        : null,
    });
  } catch (error) {
    req.logger.error(`Error fetching profile: ${error.message}`);
    res.status(500).json({ status: 500, message: error.message });
  }
};

export const getAllProfiles = async (req, res) => {
  try {
    const users = await User.getUsersWithProfileImage?.();
    const list = users ?? [];

    const fullBaseUrl = getFullBaseUrl();

    const sanitized = list.map((u) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      profileImage: u.profile_image
        ? `${fullBaseUrl}/api/v1/user-image/${u.id}`
        : null,
      createdAt: u.created_at,
    }));

    await User.logAction(req.user.id, "VIEW_PROFILES");

    res.status(200).json({
      status: 200,
      count: sanitized.length,
      data: sanitized,
    });
  } catch (error) {
    req.logger.error(`Error fetching profiles: ${error.message}`);
    res.status(500).json({ status: 500, message: error.message });
  }
};
