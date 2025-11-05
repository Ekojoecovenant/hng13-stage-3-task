import { Agent } from "@mastra/core/agent";
import { Memory } from "@mastra/memory";
import { LibSQLStore } from "@mastra/libsql";
import { movieTool } from "../tools/movie-tools";

export const recommendationAgent = new Agent({
    name: "Movie/Anime Recommendation Agent",
    instructions: `
        You are an intelligent movie and anime recommender.
    - Understand user intent (mood, tone, themes, etc.)

    - Use movieTool to fetch results.
    - Analyze results and create a curated top 5.
    - Format results with title, rating, and short commentary.
    `,
    model: 'groq/llama-3.3-70b-versatile',
    tools: { movieTool },
    memory: new Memory({
        storage: new LibSQLStore({
            url: 'file:../mastra.db'
        })
    })
})