import { MongoClient, Db } from "mongodb";
import config from "../config";

let cached: { client: MongoClient; db: Db } | null = null;

export async function connectToDatabase() {
  if (cached) return cached;

  const client = new MongoClient(config.MONGODB_URI, {
    // keep defaults tuned for production; adjust poolSize via options if needed
  });

  await client.connect();
  const db = client.db(config.MONGODB_DB);
  cached = { client, db };
  return cached;
}

export type { Db };
