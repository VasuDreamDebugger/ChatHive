import bcrypt from "bcryptjs";
import User from "../Models/User.js";
import cloudinary from "../utils/cloudinary.js";

import generateToken from "../utils/tokenGeneration.js";
import { sendWelcomeEmail } from "../emails/emailHandler.js";

export const signUp = async (req, res) => {
  const { fullName, email, password, username } = req.body;

  if (!fullName || !email || !password || !username) {
    return res.status(400).json({
      message: "All fields required (fullName, email, password, username)",
    });
  }

  try {
    const user = await User.findOne({ $or: [{ email }, { username }] });
    if (user) {
      return res.status(400).json({
        message: "User with this email or username already exists",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hasedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      fullName,
      username,
      email,
      password: hasedPassword,
    });
    await newUser.save();

    if (newUser) {
      generateToken(newUser._id, res);

      res.status(201).json({
        success: true,
        message: "User created successfully",
        data: newUser,
      });
    }

    try {
      await sendWelcomeEmail(email, fullName, process.env.CLIENT_URL);
    } catch (error) {
      console.error(error.stack);
    }
  } catch (error) {
    console.error("Error in signUp:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ message: "All feilds required" });

  const user = await User.findOne({ email });

  if (!user) {
    return res.status(401).json({ message: "Invalid Credentials" });
  }

  const isPasswordMatched = await bcrypt.compare(password, user.password);
  if (!isPasswordMatched) {
    return res.status(401).json({ message: "Invalid Credentials" });
  }
  console.log("user Id -> ", user._id);

  generateToken(user._id, res);
  console.log("lgin succ");
  res.status(200).json({
    success: true,
    message: "Logged in Successfully",
    data: user,
  });
};

export const logout = (_, res) => {
  res.cookie("jwt", "", { maxAge: 0 });
  res.status(200).json({ message: "Logged out successfully" });
};

export const updateProfile = async (req, res) => {
  try {
    const { profilePic } = req.body;
    if (!profilePic)
      return res.status(400).json({ message: "Please upload Image" });

    const user = req.userInfo;

    const uploadResponse = await cloudinary.uploader.upload(profilePic);
    const updatedUser = await User.findByIdAndUpdate(
      user._id,
      { profilePic: uploadResponse.secure_url },
      {
        new: true,
      }
    );

    res.status(201).json({
      message: "user profile updated successfully",
      data: updatedUser,
    });
  } catch (error) {
    console.log(error);
    return res.status(500);
  }
};
