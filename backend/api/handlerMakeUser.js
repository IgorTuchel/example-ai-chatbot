import User from "../database/models/user.model.js";
import { respondWithErrorJson, respondWithJson } from "../utils/json.js";
import { hashPassword } from "../auth/auth.js";

export async function handlerMakeUser(req, res) {
  const { email, username, password } = req.body;
  console.log(email);
  if (!email || !username || !password) {
    return respondWithErrorJson(res, 400, "Missing required fields");
  }
  // Need to implement regex email check and password strength check
  const hashedPass = await hashPassword(password);
  const user = new User({
    email,
    username,
    password: hashedPass,
  });

  try {
    const savedUser = await user.save();
    return respondWithJson(res, 201, {
      message: "User created",
      email: savedUser.email,
      username: savedUser.username,
    });
  } catch (Error) {
    if (Error.code === 11000) {
      return respondWithErrorJson(
        res,
        400,
        "Failed to create user; email already in use"
      );
    }
    return respondWithErrorJson(res, 400, "Failed to create user...");
  }
}
