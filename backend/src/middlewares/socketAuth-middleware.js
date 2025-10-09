import jwt from "jsonwebtoken";
import User from "../Models/User.js";
import "dotenv/config";

export const socketAuthMiddleware = async (socket, next) => {
  try {
    const token = socket.handshake.headers.cookie
      ?.split("; ")
      .find((row) => row.startsWith("jwt="))
      ?.split("=")[1];

    if (!token) {
      console.log("No token Provided");
      return next(new Error("Unauthorized ,No Token"));
    }

    const decodeToken = jwt.verify(token, process.env.MY_SECRET_TOKEN);

    if (!decodeToken) {
      console.log("Invalid Token");
      return next(new Error("Invalid Token"));
    }

    const user = await User.findById(decodeToken.userId).select("-password");
    if (!user) {
      console.log("Socket Error.. User not found");
      return next(new Error("user not found"));
    }

    socket.userInfo = user;
    socket.userId = user._id.toString();
    console.log(`Socket Authenticated for user ${user.fullName}`);
    next();
  } catch (error) {
    console.log(error.stack);
    next(new Error("Unauthorized Access"));
  }
};
