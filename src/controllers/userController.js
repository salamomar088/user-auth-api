import User from "../models/user.js";

const toBase64Preview = (data, max = 120) => {
  if (!data) return null;

  if (Buffer.isBuffer(data)) {
    const b64 = data.toString("base64");
    return b64.length > max ? b64.slice(0, max) + "..." : b64;
  }

  if (typeof data === "string") {
    return data.length > max ? data.slice(0, max) + "..." : data;
  }

  return null;
};

export const getAllUsers = async (req, res) => {
  try {
    const { name, created_after, limit } = req.query;
    const users = await User.getAll({ name, created_after, limit });

    const sanitizedUsers = users.map((u) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      profileImage: toBase64Preview(u.profile_image),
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

    await User.logAction(id, "VIEW_PROFILE");

    res.status(200).json({
      id,
      name,
      email,
      profile_image: toBase64Preview(profile_image),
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

    const sanitized = list.map((u) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      profileImage: toBase64Preview(u.profile_image),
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
