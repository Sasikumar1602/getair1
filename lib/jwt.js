import jwt from "jsonwebtoken";

export function createToken(data) {
  return jwt.sign(data, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
}

export function verifyToken(token) {
  return jwt.verify(token, process.env.JWT_SECRET);
}
