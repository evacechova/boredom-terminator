import { neon } from "@neondatabase/serverless";

const databaseUrl = process.env.DATABASE_URL_POOLED;

if (!databaseUrl) {
  throw new Error("Missing DATABASE_URL_POOLED environment variable");
}

export const sql = neon(databaseUrl);
