import User from "../Models/User.js";

export const searchUsers = async (req, res) => {
  try {
    const { query } = req.query;
    const currentUserId = req.userInfo._id;

    if (!query || query.trim().length < 2) {
      return res.status(400).json({
        message: "Search query must be at least 2 characters",
      });
    }

    const searchRegex = new RegExp(query.trim(), "i");

    const users = await User.find({
      $or: [{ username: searchRegex }, { email: searchRegex }],
      _id: { $ne: currentUserId },
    })
      .select("-password")
      .limit(50);

    res.status(200).json({ users });
  } catch (error) {
    console.error("Error in searchUsers:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
