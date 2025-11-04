export async function respondWithErrorJson(res, code, msg) {
  respondWithJson(res, code, { error: msg });
}

export async function respondWithJson(res, code, payload) {
  let jsonData = JSON.stringify(payload);
  res.header("Content-Type", "application/json");
  res.status(code).send(jsonData);
}
