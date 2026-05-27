
import { prisma } from "../config/db.js";

const getAllMovies = async (req, res) => {
    const movies = await prisma.movie.findMany();

    res.status(200).json({
        status: "success",
        data: movies,
    });
};

const getMovieById = async (req, res) => {
    const movie = await prisma.movie.findUnique({
        where: { id: req.params.id },
    });

    if (!movie) {
        return res.status(404).json({ error: "Movie not found" });
    }

    res.status(200).json({
        status: "success",
        data: movie,
    });
};

const createMovie = async (req, res) => {
    const { title, description, releaseDate } = req.body;

    const movie = await prisma.movie.create({
        data: {
            title,
            description,
            releaseDate,
        },
    });

    res.status(201).json({
        status: "success",
        data: movie,
    });
};

export { getAllMovies, getMovieById, createMovie };