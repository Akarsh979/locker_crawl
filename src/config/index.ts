export const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/myapp";
export const MONGODB_DB = process.env.MONGODB_DB || "myapp";
export const NODE_ENV = process.env.NODE_ENV || "development";

export const isProd = NODE_ENV === "production";

export default {
  MONGODB_URI,
  MONGODB_DB,
  NODE_ENV,
  isProd,
};
