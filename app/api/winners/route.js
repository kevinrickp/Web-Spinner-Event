import { db } from "@/lib/db";

export async function GET() {
  try {
    // Ambil semua winners - gunakan data dari kolom yang tersimpan
    const [rows] = await db.query(`
      SELECT 
        w.id,
        w.participant_name as name, 
        w.participant_nomor as nomor,
        w.participant_asal_sekolah as asal_sekolah,
        w.prize_name,
        w.won_at
      FROM winners w
      ORDER BY w.won_at DESC
    `);

    return Response.json(rows);
  } catch (error) {
    console.error("GET winners error:", error);
    return Response.json([], { status: 200 });
  }
}

export async function POST(req) {
  try {
    const { participantId, prizeId } = await req.json();

    if (!participantId || !prizeId) {
      return Response.json(
        { error: "participantId and prizeId required" },
        { status: 400 }
      );
    }

    // Ambil data participant
    const [participantRows] = await db.query(
      "SELECT name, nomor, asal_sekolah FROM participants WHERE id = ?",
      [participantId]
    );

    if (participantRows.length === 0) {
      return Response.json(
        { error: "Participant not found" },
        { status: 404 }
      );
    }

    const participant = participantRows[0];

    // Ambil data prize
    const [prizeRows] = await db.query(
      "SELECT name, is_special FROM prizes WHERE id = ?",
      [prizeId]
    );

    if (prizeRows.length === 0) {
      return Response.json(
        { error: "Prize not found" },
        { status: 404 }
      );
    }

    const prize = prizeRows[0];

    // Start transaction
    await db.query("START TRANSACTION");

    try {
      // SOLUSI SEDERHANA: Simpan winner dengan participant_id dan prize_id = NULL
      // Simpan semua data di kolom terpisah
      await db.query(
        `INSERT INTO winners 
         (participant_id, participant_name, participant_nomor, participant_asal_sekolah, 
          prize_id, prize_name, prize_is_special, won_at) 
         VALUES (NULL, ?, ?, ?, NULL, ?, ?, NOW())`,
        [
          participant.name,
          participant.nomor,
          participant.asal_sekolah,
          prize.name,
          prize.is_special
        ]
      );

      // Sekarang baru hapus participant dan prize
      await db.query("DELETE FROM participants WHERE id = ?", [participantId]);
      await db.query("DELETE FROM prizes WHERE id = ?", [prizeId]);

      // Commit
      await db.query("COMMIT");

      return Response.json({ success: true });
    } catch (error) {
      await db.query("ROLLBACK");
      console.error("Transaction error:", error);
      throw error;
    }

  } catch (error) {
    console.error("POST winners error:", error);
    return Response.json(
      { error: "database error: " + error.message },
      { status: 500 }
    );
  }
}

// DELETE winner dan restore participant + prize
export async function DELETE(req) {
  try {
    const { winnerId } = await req.json();

    if (!winnerId) {
      return Response.json(
        { error: "winnerId required" },
        { status: 400 }
      );
    }

    // Ambil data winner lengkap
    const [winnerRows] = await db.query(
      `SELECT 
        participant_name, participant_nomor, participant_asal_sekolah,
        prize_name, prize_is_special
       FROM winners 
       WHERE id = ?`,
      [winnerId]
    );

    if (winnerRows.length === 0) {
      return Response.json(
        { error: "Winner not found" },
        { status: 404 }
      );
    }

    const winner = winnerRows[0];

    // Validasi data lengkap
    if (!winner.participant_name || !winner.prize_name) {
      return Response.json(
        { error: "Winner data incomplete - cannot restore" },
        { status: 400 }
      );
    }

    // Start transaction
    await db.query("START TRANSACTION");

    try {
      // 1. Kembalikan participant ke tabel participants
      await db.query(
        "INSERT INTO participants (name, nomor, asal_sekolah) VALUES (?, ?, ?)",
        [
          winner.participant_name,
          winner.participant_nomor,
          winner.participant_asal_sekolah
        ]
      );

      // 2. Kembalikan prize ke tabel prizes
      await db.query(
        "INSERT INTO prizes (name, is_special) VALUES (?, ?)",
        [
          winner.prize_name,
          winner.prize_is_special || 0
        ]
      );

      // 3. Hapus winner
      await db.query("DELETE FROM winners WHERE id = ?", [winnerId]);

      // Commit
      await db.query("COMMIT");

      return Response.json({ 
        success: true,
        message: "Winner deleted, participant and prize restored"
      });

    } catch (error) {
      await db.query("ROLLBACK");
      console.error("Delete transaction error:", error);
      throw error;
    }

  } catch (error) {
    console.error("DELETE winners error:", error);
    return Response.json(
      { error: error.message || "Failed to delete winner" },
      { status: 500 }
    );
  }
}