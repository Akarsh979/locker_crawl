import bcrypt from "bcryptjs";
import { connectToDatabase } from "./mongo";

const COLLECTION = "passwords";
const SALT_ROUNDS = 12;

export async function hashPassword(plain: string) {
  const salt = await bcrypt.genSalt(SALT_ROUNDS);
  return bcrypt.hash(plain, salt);
}

export async function storePassword(plain: string) {
  const { db } = await connectToDatabase();
  const hashed = await hashPassword(plain);
  const now = new Date();
  const result = await db
    .collection(COLLECTION)
    .insertOne({ hash: hashed, createdAt: now });
  return { id: result.insertedId.toString(), createdAt: now.toISOString() };
}

export async function verifyAgainstLatest(plain: string) {
  const { db } = await connectToDatabase();
  const doc = await db
    .collection(COLLECTION)
    .findOne({}, { sort: { createdAt: -1 } });
  if (!doc) return { ok: false, reason: "no_password_stored" };
  const match = await bcrypt.compare(plain, doc.hash);
  return { ok: match };
}
