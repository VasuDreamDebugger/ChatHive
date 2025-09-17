import "dotenv/config";
import jwt from "jsonwebtoken";
import User from "../Models/User.js";

export const protectedRoute = async (req, res, next) => {
  try {
    const token = res.cookie.jwt;

    if (!token) return res.status(401).json({ message: "Unauthorized Access" });

    const validToken = jwt.verify(token, process.env.MY_SECRET_TOKEN);
    console.log(validToken);
    const userInfo = await User.findOne(validToken._id).select("-password");

    if (!userInfo) return res.status(401).json("Unauthorized Access");

    req.userInfo = userInfo;
    next();
  } catch (error) {
    console.error("Error in ProtectedMiddleware", error.stack);
    return res.status(500).json({ message: "Internal server Error" });
  }
};
