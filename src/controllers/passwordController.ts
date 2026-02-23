import { NextResponse } from "next/server";
import * as passwordService from "../services/passwordService";
import { createPasswordSchema } from "../lib/validators";

export async function createPassword(req: Request) {
  try {
    const body = await req.json();
    const parsed = createPasswordSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, errors: parsed.error.format() },
        { status: 400 },
      );
    }

    const created = await passwordService.storePassword(parsed.data.password);
    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: "Failed to store password" },
      { status: 500 },
    );
  }
}

export async function verifyPassword(req: Request) {
  try {
    const body = await req.json();
    const parsed = createPasswordSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, errors: parsed.error.format() },
        { status: 400 },
      );
    }

    const res = await passwordService.verifyAgainstLatest(parsed.data.password);
    if (res.reason === "no_password_stored") {
      return NextResponse.json(
        { success: false, error: "No stored password to verify against" },
        { status: 404 },
      );
    }

    return NextResponse.json({ success: true, match: res.ok });
  } catch (err) {
    return NextResponse.json(
      { success: false, error: "Failed to verify password" },
      { status: 500 },
    );
  }
}
