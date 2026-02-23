import { verifyPassword } from "../../../../controllers/passwordController";

export async function POST(request: Request) {
  return verifyPassword(request);
}
