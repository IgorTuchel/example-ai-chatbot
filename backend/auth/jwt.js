import pkg from "jsonwebtoken";

const { sign, verify } = pkg;

export async function makeJWT(email, expiresIn, secret) {
  const token = sign(
    {
      iss: "ai-chatbot",
      sub: email,
      iat: Math.floor(Date.now() / 1000),
      expiresIn: Math.floor(Date.now() / 1000) + expiresIn,
    },
    secret,
    { algorithm: "HS256" }
  );
  return token;
}

export async function verifyJWT(token, secret) {
  let decoded;
  try {
    decoded = verify(token, secret);
  } catch (err) {
    throw new Error("Invalid token");
  }
  if (decoded.iss !== "ai-chatbot") {
    throw new Error("Invalid token issuer");
  }
  if (decoded.expiresIn < Math.floor(Date.now() / 1000)) {
    throw new Error("Token expired");
  }
  if (!decoded.sub) {
    throw new Error("Token missing subject");
  }

  return decoded.sub;
}

export async function extractJWTFromHeader(req) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return null;
  }
  const token = authHeader.split(" ")[1];
  return token;
}
