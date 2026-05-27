
import { prisma } from "../config/db.js";

const getAllUsers = async (req, res) => {
    const users = await prisma.user.findMany({
        select: {
            id: true,
            name: true,
            email: true,
        },
    });

    res.status(200).json({
        status: "success",
        data: users,
    });
};

const getUserById = async (req, res) => {
    const user = await prisma.user.findUnique({
        where: { id: req.params.id },
        select: {
            id: true,
            name: true,
            email: true,
        },
    });

    if (!user) {
        return res.status(404).json({ error: "User not found" });
    }

    res.status(200).json({
        status: "success",
        data: user,
    });
};

export { getAllUsers, getUserById };