
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
})

const connectdb = async () => {
    try {
        await prisma.$connect()
        console.log("db connected via prisma")
    } catch (error) {
        console.error(`db connection error: ${error.message}`);
        process.exit(1);
    }
}

const disconnectdb = async () => {
    await prisma.$disconnect()
}

export { prisma, connectdb, disconnectdb };