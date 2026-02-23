import { createPassword } from "../../../controllers/passwordController";

export async function POST(request: Request) {
  return createPassword(request);
}
