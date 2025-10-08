import mongoose from "mongoose";
import "dotenv/config";
import jwt from "jsonwebtoken";
import User from "../Models/User.js";

// export const protectedRoute = async (req, res, next) => {
//   try {
//     const token = req.cookies.jwt;
//     //console.log("proteced called", token);
//     if (!token)
//       return res.status(401).json({ message: "Unauthorized Access ,no token" });

//     const validToken = jwt.verify(token, process.env.MY_SECRET_TOKEN);

//     console.log("validToken", validToken);

//     const userId = new mongoose.Types.ObjectId(validToken.userId);

//     //if (validToken) return res.status(200).json({ data: validToken });
//     console.log("findone");
//     const userInfo = await User.findOne(validToken.userId).select("-password");
//     console.log("user info", userInfo);
//     if (!userInfo) return res.status(401).json("Unauthorized Access");

//     req.userInfo = userInfo;
//     next();
//   } catch (error) {
//     console.error("Error in ProtectedMiddleware", error.stack);
//     return res.status(500).json({ message: "Internal server Error" });
//   }
// };

export const protectedRoute = async (req, res, next) => {
  try {
    const token = req.cookies.jwt;
    if (!token)
      return res
        .status(401)
        .json({ message: "Unauthorized - No token provided" });

    const decoded = jwt.verify(token, process.env.MY_SECRET_TOKEN);
    if (!decoded)
      return res.status(401).json({ message: "Unauthorized - Invalid token" });

    const user = await User.findById(decoded.userId).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });

    req.userInfo = user;
    next();
  } catch (error) {
    console.log("Error in protectRoute middleware:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
