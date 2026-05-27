
import express from "express";

import authRoutes from "./routes/authRoutes.js";
import movieRoutes from "./routes/movieRoutes.js";
import userRoutes from "./routes/authRoutes.js";
import watchlistRoutes from "./routes/watchlistRoutes.js";

const app = express();

app.use("/auth", authRoutes);
app.use("/movies", movieRoutes);
app.use("/users", userRoutes);
app.use("/watchlist", watchlistRoutes);


const port = 5001;

app.listen(port, () => {
    console.log(`server running on http://localhost:${port}`);
});

