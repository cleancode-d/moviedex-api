
import express from "express";
import { connectdb, disconnectdb } from "./config/db.js";

import { config } from "dotenv"

import authRoutes from "./routes/authRoutes.js";
import movieRoutes from "./routes/movieRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import watchlistRoutes from "./routes/watchlistRoutes.js";

config();
connectdb();

const app = express();

// body parsing middlewars
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use("/auth", authRoutes);
app.use("/movies", movieRoutes);
app.use("/users", userRoutes);
app.use("/watchlist", watchlistRoutes);


const port = 5001;

const server = app.listen(port, () => {
    console.log(`server running on http://localhost:${port}`);
});

// handle unhandled promise rejections (e.g., database connection errors)
process.on("unhandledRejection", (err) => {
    console.error("Unhandled Rejection:", err);
    server.close(async () => {
        await disconnectdb();
        process.exit(1);
    });
});

// handle uncaught exceptions
process.on("uncaughtException", async (err) => {
    console.error("Uncaught Exception:", err);
    await disconnectdb();
    process.exit(1);
});

// graceful shutdown
process.on("SIGTERM", async () => {
    console.log("SIGTERM received, shutting down gracefully");
    server.close(async () => {
        await disconnectdb();
        process.exit(0);
    });
});