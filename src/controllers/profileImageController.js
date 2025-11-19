import User from "../models/user.js";

export const getUserProfileImage = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);

    if (!user || !user.profile_image) {
      return res
        .status(404)
        .json({ status: 404, message: "Profile image not found" });
    }
    res.setHeader("Content-Type", "image/jpeg");
    return res.send(user.profile_image);
  } catch (error) {
    return res.status(500).json({ status: 500, message: error.message });
  }
};
