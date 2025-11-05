import dotenv from "dotenv";
dotenv.config();

export const env = {
    TMDB_API_KEY: process.env.TMDB_API_KEY!,
}