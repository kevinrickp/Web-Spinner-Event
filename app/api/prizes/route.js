import { db } from "@/lib/db";

// Get available prizes
export async function GET() {
  try {
    // PERBAIKAN: JOIN winners sudah tidak pakai prize_id (NULL)
    // Hitung winners berdasarkan prize_name
    const [rows] = await db.query(`
      SELECT 
        p.*,
        (SELECT COUNT(*) FROM winners w WHERE w.prize_name = p.name) as won_count,
        pp.name as predefined_winner_name
      FROM prizes p
      LEFT JOIN participants pp ON p.predefined_winner_id = pp.id
      HAVING won_count < p.quantity
      ORDER BY 
        CASE p.type
          WHEN 'smartwatch' THEN 1
          WHEN 'smartphone' THEN 2
          WHEN 'iphone16' THEN 3
          WHEN 'fazzio' THEN 4
        END
    `);

    return Response.json(rows);
  } catch (error) {
    console.error("GET prizes error:", error);
    return Response.json([], { status: 500 });
  }
}

// Set predefined winner for special prizes
export async function POST(req) {
  try {
    const { prizeId, participantId } = await req.json();

    if (!prizeId) {
      return Response.json(
        { error: "prizeId required" },
        { status: 400 }
      );
    }

    // Check if prize is special (can have predefined winner)
    const [prize] = await db.query(
      "SELECT is_special FROM prizes WHERE id = ?",
      [prizeId]
    );

    if (prize.length === 0) {
      return Response.json(
        { error: "Prize not found" },
        { status: 404 }
      );
    }

    if (!prize[0].is_special) {
      return Response.json(
        { error: "Only iPhone 16 and Yamaha Fazzio can have predefined winners" },
        { status: 400 }
      );
    }

    // Update predefined winner
    await db.query(
      "UPDATE prizes SET predefined_winner_id = ? WHERE id = ?",
      [participantId || null, prizeId]
    );

    return Response.json({ success: true });
  } catch (error) {
    console.error("POST prizes error:", error);
    return Response.json(
      { error: "database error" },
      { status: 500 }
    );
  }
}