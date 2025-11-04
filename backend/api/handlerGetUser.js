import User from "../database/models/user.model.js";
import { respondWithJson } from "../utils/json.js";

export async function handlerGetUserInfo(req, res) {
  console.log(req.params);
  const dbUser = await User.findOne({ email: req.params.email });
  return respondWithJson(res, 200, {
    email: dbUser.email,
    username: dbUser.username,
  });
}
