import { db } from "@/lib/db";

export async function GET() {
  const [rows] = await db.query(`
    SELECT p.name, w.created_at
    FROM winners w
    JOIN participants p ON w.participant_id = p.id
    ORDER BY w.created_at ASC
  `);

  return Response.json(rows);
}
