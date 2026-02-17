"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const mongoose_1 = __importDefault(require("mongoose"));
const dotenv_1 = __importDefault(require("dotenv"));
const appointmentRoutes_1 = __importDefault(require("./routes/appointmentRoutes"));
dotenv_1.default.config();
const app = (0, express_1.default)();
app.use(express_1.default.json());
// ✅ routes
app.use("/api/appointments", appointmentRoutes_1.default);
// ✅ home route
app.get("/", (_req, res) => {
    res.send("✅ Server is running");
});
const PORT = process.env.PORT ? Number(process.env.PORT) : 5000;
const MONGO_URI = process.env.MONGO_URI;
if (!MONGO_URI) {
    console.log("❌ MONGO_URI missing in .env");
    process.exit(1);
}
mongoose_1.default
    .connect(MONGO_URI)
    .then(() => {
    console.log("✅ MongoDB Connected");
    app.listen(PORT, () => {
        console.log(`🚀 Listening on http://localhost:${PORT}`);
    });
})
    .catch((err) => {
    console.log("❌ MongoDB connection failed:", err.message);
    process.exit(1);
});
