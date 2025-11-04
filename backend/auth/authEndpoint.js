import { verifyJWT, extractJWTFromHeader } from "./jwt.js";

export async function protectedRouted(req, res, next) {
  const token = await extractJWTFromHeader(req);
  if (!token) {
    return res.status(401).json({ error: "Unauthorized: No token provided" });
  }
  const email = await verifyJWT(token, process.env.JWT_SECRET);
  if (!email) {
    return res.status(401).json({ error: "Unauthorized: Invalid token" });
  }
  req.params.email = email;
  next();
}
