import { comparedHashedPassword } from "../auth/auth.js";
import User from "../database/models/user.model.js";
import { respondWithErrorJson } from "../utils/json.js";

export async function handlerDeleteUser(req, res) {
  const email = req.params.email;
  let { password } = req.body;
  if (!password) {
    return respondWithErrorJson(res, 400, "Missing required fields");
  }

  const dbUser = await User.findOne({ email: email });
  if (!dbUser) {
    return respondWithErrorJson(res, 404, "User not found");
  }

  const isSamePassword = await comparedHashedPassword(
    password,
    dbUser.password
  );
  if (!isSamePassword) {
    return respondWithErrorJson(res, 404, "Password is incorrect");
  }

  await User.deleteOne({ email: email });
  return respondWithErrorJson(res, 200, "User deleted");
}
