import { neon } from "@neondatabase/serverless";

const databaseUrl = process.env.DATABASE_URL_POOLED;

if (!databaseUrl) {
  throw new Error("Missing DATABASE_URL_POOLED environment variable");
}

export const sql = neon(databaseUrl);

const developmentEndpointId = process.env.NEON_DEVELOPMENT_ENDPOINT_ID?.trim();
const databaseHostname = URL.parse(databaseUrl)?.hostname;
const databaseEndpointId = databaseHostname?.split(".")[0].replace(/-pooler$/, "");
const neonEndpointPattern = /^ep-[a-z0-9-]+$/;

export const eventWritesAllowed =
  process.env.NODE_ENV === "development" ||
  (!!developmentEndpointId &&
    neonEndpointPattern.test(developmentEndpointId) &&
    !!databaseHostname?.endsWith(".neon.tech") &&
    !!databaseEndpointId &&
    neonEndpointPattern.test(databaseEndpointId) &&
    databaseEndpointId !== developmentEndpointId);
