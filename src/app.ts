import express from "express";
import userRoutes from "./routes/user.routes";
import cookieParser from "cookie-parser";

const app = express();

app.use(express.json());
app.use(cookieParser())

app.use("/users", userRoutes);

// app.get("/", (req, res)=>{res.send("API is running")})

export default app;