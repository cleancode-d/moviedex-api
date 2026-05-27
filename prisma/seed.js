
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
const userId = "bed29a3e-8386-4506-b44b-8fd7fb886c23";


const movies = [
    {
        title: "Avengers: Endgame",
        overview: "The Avengers assemble once more to reverse Thanos' actions and restore balance.",
        releaseYear: 2019,
        genres: ["Action", "Adventure", "Sci-Fi"],
        runtime: 181,
        posterUrl: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
        createdBy: userId,
    },
    {
        title: "Joker",
        overview: "A mentally troubled comedian descends into madness and becomes the Joker.",
        releaseYear: 2019,
        genres: ["Crime", "Drama", "Thriller"],
        runtime: 122,
        posterUrl: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
        createdBy: userId,
    },
    {
        title: "Titanic",
        overview: "A love story unfolds aboard the ill-fated RMS Titanic.",
        releaseYear: 1997,
        genres: ["Drama", "Romance"],
        runtime: 195,
        posterUrl: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
        createdBy: userId,
    },
    {
        title: "Avatar",
        overview: "A paraplegic marine is sent to Pandora on a unique mission.",
        releaseYear: 2009,
        genres: ["Action", "Adventure", "Sci-Fi"],
        runtime: 162,
        posterUrl: "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg",
        createdBy: userId,
    },
    {
        title: "The Lion King",
        overview: "A young lion prince flees his kingdom only to learn his destiny.",
        releaseYear: 1994,
        genres: ["Animation", "Adventure", "Drama"],
        runtime: 88,
        posterUrl: "https://image.tmdb.org/t/p/w500/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg",
        createdBy: userId,
    },
    {
        title: "Gladiator",
        overview: "A betrayed Roman general seeks revenge against the corrupt emperor.",
        releaseYear: 2000,
        genres: ["Action", "Drama"],
        runtime: 155,
        posterUrl: "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg",
        createdBy: userId,
    },
    {
        title: "The Wolf of Wall Street",
        overview: "The rise and fall of a stockbroker who indulges in corruption and excess.",
        releaseYear: 2013,
        genres: ["Biography", "Crime", "Drama"],
        runtime: 180,
        posterUrl: "https://image.tmdb.org/t/p/w500/34m2tygAYBGqA9MXKhRDtzYd4MR.jpg",
        createdBy: userId,
    },
    {
        title: "Doctor Strange",
        overview: "A former surgeon becomes a powerful sorcerer after a tragic accident.",
        releaseYear: 2016,
        genres: ["Action", "Adventure", "Fantasy"],
        runtime: 115,
        posterUrl: "https://image.tmdb.org/t/p/w500/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg",
        createdBy: userId,
    },
    {
        title: "Mad Max: Fury Road",
        overview: "In a post-apocalyptic wasteland, Max teams up with Furiosa to escape a tyrant.",
        releaseYear: 2015,
        genres: ["Action", "Adventure", "Sci-Fi"],
        runtime: 120,
        posterUrl: "https://image.tmdb.org/t/p/w500/8tZYtuWezp8JbcsvHYO0O46tFbo.jpg",
        createdBy: userId,
    },
    {
        title: "Frozen",
        overview: "A princess sets out to end an eternal winter caused by her sister’s powers.",
        releaseYear: 2013,
        genres: ["Animation", "Adventure", "Comedy"],
        runtime: 102,
        posterUrl: "https://image.tmdb.org/t/p/w500/kgwjIb2JDHRhNk13lmSxiClFjVk.jpg",
        createdBy: userId,
    },
];

const main = async () => {
    console.log("Seeding movies...");

    for (const movie of movies) {
        await prisma.movie.create({
            data: movie,
        });
        console.log(`Created movie: ${movie.title}`);
    }

    console.log("Seeding completed!");
};

main()
    .catch((err) => {
        console.error(err);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });