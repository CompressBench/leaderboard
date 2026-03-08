import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { hashToken } from "@/lib/auth";

function generateToken(): string {
  const bytes = new Uint8Array(24);
  crypto.getRandomValues(bytes);
  const hex = Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return `cb_tok_${hex}`;
}

export async function POST() {
  const token = generateToken();
  const tokenHash = await hashToken(token);
  const id = crypto.randomUUID();

  await db.execute({
    sql: "INSERT INTO tokens (id, token_hash, created_at) VALUES (?, ?, datetime('now'))",
    args: [id, tokenHash],
  });

  return NextResponse.json(
    {
      token,
      message:
        "Save this token — it cannot be retrieved later. Set it as COMPRESSBENCH_TOKEN or pass to compressbench register.",
    },
    { status: 201 }
  );
}
