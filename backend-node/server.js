import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

import uploadRoutes from "./routes/uploadRoutes.js";
import matchRoutes from "./routes/matchRoutes.js";
import domainRoutes from "./routes/domainRoutes.js";
import analysisRoutes from "./routes/analysisRoutes.js";

dotenv.config({
    path : './.env'
});
connectDB();

const app = express();
app.use(cors({ origin: "*" }));
app.use(express.json({ limit: "50mb" }));



app.use("/api/upload", uploadRoutes);
app.use("/api/match", matchRoutes);
app.use("/api/domain", domainRoutes);
app.use("/api/analysis", analysisRoutes);
console.log("MONGODB_URI =", process.env.MONGODB_URI);

app.listen(process.env.PORT, () => console.log(`Node server running on ${process.env.PORT}`));
