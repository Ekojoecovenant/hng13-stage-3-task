import { createTool } from "@mastra/core/tools";
import { z } from "zod";
import axios from "axios";
import { env } from "../config/env";

export const movieTool = createTool({
  id: "movieTool",
  description: "Fetch movies or anime recommendations based on query or genre",
  inputSchema: z.object({
    type: z.enum(["movie", "anime"]).default("anime"),
    query: z.string(),
    title: z.string()
  }),
  outputSchema: z.object({
    results: z.array(z.object({
      title: z.string(),
      synopsis: z.string().optional(),
      rating: z.number().optional(),
    })),
  }),
  execute: async ({ context }) => {
    const res = await axios.get(`https://api.themoviedb.org/3/search/movie?api_key=${env.TMDB_API_KEY}&query=${context.title}`);
    const data = await res.data;
    // console.log(`Context title: ${context.title}`);
    // console.log(data.results);
    return {
      results: data.results.slice(0, 5).map((m: any) => ({
        title: m.title,
        synopsis: m.overview,
        rating: m.vote_average,
      })),
    };
    // }
  },
});
