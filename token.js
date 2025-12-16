import jwt from "jsonwebtoken";

export const generateAccessToken = (user) => {
  console.log("USER = = = == ",user);
  
  return jwt.sign(
    { userId: user.user_id, role: user.role },
    process.env.ACCESS_TOKEN_SECRET,
    { expiresIn: "15m" }
  );
};

export const generateRefreshToken = (userId) => {
  return jwt.sign({ userId }, process.env.REFRESH_TOKEN_SECRET, {
    expiresIn: "7d",
  });
};
