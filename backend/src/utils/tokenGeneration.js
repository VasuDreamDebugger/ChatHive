import jwt from "jsonwebtoken";

const generateToken = (userId, res) => {
  const MY_SECRET_TOKEN = process.env.MY_SECRET_TOKEN;
  const token = jwt.sign({ userId: userId }, MY_SECRET_TOKEN, {
    expiresIn: "7d",
  });
  res.cookie("jwt", token, {
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true, //XSS attacks:cross-site scripting
    sameSite: "strict", //CSRF attacks
    secure: process.env.NODE_ENV === "production" ? true : false,
  });

  return token;
};

export default generateToken;
