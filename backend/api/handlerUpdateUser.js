import { comparedHashedPassword, hashPassword } from "../auth/auth.js";
import User from "../database/models/user.model.js";
import { respondWithErrorJson, respondWithJson } from "../utils/json.js";

export async function handlerUpdateUser(req, res) {
  let { username } = req.body;
  if (!username) {
    return respondWithErrorJson(res, 400, "Missing required fields");
  }

  username = String(username).trim();

  if (username.length < 3 || username.length > 30) {
    return respondWithErrorJson(
      res,
      400,
      "Username must be between 3 and 30 characters"
    );
  }

  const dbUser = await User.findOneAndUpdate(
    { email: req.params.email },
    { username: username },
    { new: true }
  );

  if (!dbUser) {
    return respondWithErrorJson(res, 404, "User not found");
  }

  return respondWithJson(res, 200, {
    message: "User updated",
    email: dbUser.email,
    username: dbUser.username,
  });
}

export async function handlerUpdateUserPassword(req, res) {
  let { oldPassword, newPassword } = req.body;
  if (!oldPassword || !newPassword) {
    return respondWithErrorJson(res, 400, "Missing required fields");
  }

  let dbUser = await User.findOne({ email: req.params.email });
  if (!dbUser) {
    return respondWithErrorJson(res, 404, "User not found");
  }

  let isSamePassword = await comparedHashedPassword(
    oldPassword,
    dbUser.password
  );
  if (!isSamePassword) {
    return respondWithErrorJson(res, 404, "Old password is incorrect");
  }

  isSamePassword = await comparedHashedPassword(newPassword, dbUser.password);

  if (isSamePassword) {
    return respondWithErrorJson(
      res,
      400,
      "New password must be different from the old one"
    );
  }

  newPassword = String(newPassword).trim();
  const hashedPass = await hashPassword(newPassword);

  if (newPassword.length < 6 || newPassword.length > 100) {
    return respondWithErrorJson(
      res,
      400,
      "Password must be between 6 and 100 characters"
    );
  }

  dbUser = await User.findOneAndUpdate(
    { email: req.params.email },
    { password: hashedPass },
    { new: true }
  );

  return respondWithJson(res, 200, {
    message: "User password updated",
    email: dbUser.email,
    username: dbUser.username,
  });
}
