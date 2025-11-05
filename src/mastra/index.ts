
import { Mastra } from '@mastra/core/mastra';
import { PinoLogger } from '@mastra/loggers';
import { LibSQLStore } from '@mastra/libsql';
import { recommendationAgent } from './agents/recommendation-agent';

export const mastra = new Mastra({
  agents: { recommendationAgent },
  storage: new LibSQLStore({
    url: ":memory:",
  }),
  logger: new PinoLogger({
    name: "Mastra",
    level: "info",
  }),
  observability: {
    default: { enabled: true }, // enables DefaultExporter for AI tracing
  },
  bundler: {
    externals: ["axios"]
  }
});
