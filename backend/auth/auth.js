import bcrypt from "bcrypt";

export async function hashPassword(password) {
  const saltRound = 13;
  const hashedPass = await bcrypt.hash(password, saltRound);
  return hashedPass;
}

export async function comparedHashedPassword(password, hashedPassword) {
  return await bcrypt.compare(password, hashedPassword);
}
