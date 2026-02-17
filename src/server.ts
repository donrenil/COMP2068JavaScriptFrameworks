import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";
import appointmentRoutes from "./routes/appointmentRoutes";

dotenv.config();

const app = express();
app.use(express.json());


const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  max: 100, 
  message: "Too many requests from this IP, please try again later."
});

// Apply rate limiter to API routes only
app.use("/api", limiter);


app.use("/api/appointments", appointmentRoutes);


app.get("/", (_req, res) => {
  res.send(" Server is running");
});


const PORT = process.env.PORT ? Number(process.env.PORT) : 5000;
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.log(" MONGO_URI missing in .env");
  process.exit(1);
}


mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");

    app.listen(PORT, () => {
      console.log(` Listening on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.log("MongoDB connection failed:", err.message);
    process.exit(1);
  });
