import { pool } from "./db.js";
import bcrypt from "bcrypt";
import { generateAccessToken, generateRefreshToken } from "./token.js";
import TryCatch from "./TryCatch.js";
import ErrorHandler from "./ErrorHandler.js";

export const register = TryCatch(async (req, res, next) => {
  const { name, email, password, age, gender, role = "user" } = req.body;

  const userExists = await pool.query("SELECT * FROM users WHERE email=$1", [
    email,
  ]);
  if (userExists.rows.length > 0) {
    throw new ErrorHandler(400, "Email already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const result = await pool.query(
    `INSERT INTO users (name, email, password, age, gender, role)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING user_id, name, email, age, gender, role, created_at`,
    [name, email, hashedPassword, age, gender, role]
  );

  res.status(201).json({
    success: true,
    data: result.rows[0],
  });
});

export const login = TryCatch(async (req, res, next) => {
  const { email, password } = req.body;

  const result = await pool.query("SELECT * FROM users WHERE email=$1", [
    email,
  ]);
  const user = result.rows[0];

  if (!user) throw new ErrorHandler(400, "Invalid email or password");

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new ErrorHandler(400, "Invalid email or password");

  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    sameSite: "strict",
  });

  const { password: pwd, ...userWithoutPassword } = user;

  return res.json({
    success: true,
    data: {
      user: {
        ...userWithoutPassword,
        accessToken,
      },
    },
  });
});

export const refreshToken = TryCatch(async (req, res, next) => {
  const token = req.cookies.refreshToken;

  if (!token) {
    throw new ErrorHandler(401, "No refresh token found");
  }

  // 1. Verify refresh token
  let decoded;
  try {
    decoded = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);
  } catch (err) {
    throw new ErrorHandler(403, "Invalid or expired refresh token");
  }

  const userId = decoded.userId;

  // 2. Check if user still exists
  const result = await pool.query("SELECT * FROM users WHERE user_id=$1", [userId]);

  if (result.rows.length === 0) {
    throw new ErrorHandler(404, "User no longer exists");
  }

  const user = result.rows[0];

  // 3. Generate NEW access token
  const newAccessToken = generateAccessToken(user);

  // 4. (OPTIONAL — token rotation) 
  //    Generate new refresh token and set cookie again
  const newRefreshToken = jwt.sign(
    { userId: user.user_id },
    process.env.REFRESH_TOKEN_SECRET,
    { expiresIn: "7d" }
  );

  res.cookie("refreshToken", newRefreshToken, {
    httpOnly: true,
    secure: false,
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  // 5. Send new access token
  return res.json({
    success: true,
    accessToken: newAccessToken,
  });
});

export const logout = async (req, res) => {
  res.clearCookie("refreshToken");
  return res.json({ message: "Logged out" });
};
