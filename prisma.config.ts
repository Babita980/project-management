// prisma.config.ts
import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  // Where your schema file is
  schema: "prisma/schema.prisma",

  // Optional but recommended: where migrations live
  migrations: {
    path: "prisma/migrations",
  },

  // THIS replaces `url = env("DATABASE_URL")` from schema.prisma
  datasource: {
    url: env("DATABASE_URL"),
  },
});
