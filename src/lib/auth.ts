import { db } from "./db";

export async function hashToken(token: string): Promise<string> {
  const data = new TextEncoder().encode(token);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function validateToken(
  token: string | null
): Promise<{ valid: false; error: string } | { valid: true; tokenId: string }> {
  if (!token) {
    return { valid: false, error: "Missing X-CompressBench-Token header" };
  }
  if (!token.startsWith("cb_tok_")) {
    return { valid: false, error: "Invalid token format" };
  }

  const tokenHash = await hashToken(token);
  const result = await db.execute({
    sql: "SELECT id FROM tokens WHERE token_hash = ? AND is_active = 1",
    args: [tokenHash],
  });

  if (result.rows.length === 0) {
    return { valid: false, error: "Invalid or inactive token" };
  }

  return { valid: true, tokenId: result.rows[0].id as string };
}
