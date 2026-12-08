import { MongoClient, Db } from "mongodb";

const globalForMongo = globalThis as unknown as {
  mongoClient?: MongoClient;
  mongoPromise?: Promise<MongoClient>;
};

export function isMongoConfigured(): boolean {
  const uri = process.env.MONGODB_URI;
  return Boolean(uri && !uri.includes("username:password@cluster"));
}

export async function getMongoDb(): Promise<Db | null> {
  if (!isMongoConfigured()) {
    return null;
  }

  const uri = process.env.MONGODB_URI!;
  const dbName = process.env.MONGODB_DB_NAME || "oryveth";

  try {
    if (!globalForMongo.mongoPromise) {
      const client = new MongoClient(uri);
      globalForMongo.mongoClient = client;
      globalForMongo.mongoPromise = client.connect();
    }
    const client = await globalForMongo.mongoPromise;
    return client.db(dbName);
  } catch (err) {
    console.error("MongoDB connection error:", err);
    return null;
  }
}
