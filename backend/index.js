import express from "express";
import users from "./routes/users.js";
import login from "./routes/login.js";
import refresh from "./routes/refresh.js";
import connectDB from "./database/database.js";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

dotenv.config();
const PORT = process.env.PORT || 5000;
const app = express();

app.use(cookieParser());
app.use(express.json());

app.use("/users", users);
app.use("/login", login);
app.use("/refresh", refresh);

app.listen(PORT, () => {
  connectDB();
  console.log(`Server is running on port ${PORT}`);
});
