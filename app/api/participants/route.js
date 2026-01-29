import { db } from "@/lib/db";

export async function GET() {
  try {
    // PERBAIKAN: Jangan JOIN ke winners karena participant_id sekarang NULL
    // Cukup ambil semua participants yang ID-nya tidak ada di winners.participant_name
    const [rows] = await db.query(`
      SELECT p.id, p.name, p.nomor, p.asal_sekolah
      FROM participants p
    `);

    return Response.json(rows);
  } catch (error) {
    console.error(error);
    return Response.json([], { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, nomor, asal_sekolah } = body;

    // Validasi input
    if (!name || name.trim() === "") {
      return Response.json(
        { error: "Nama peserta tidak boleh kosong" },
        { status: 400 }
      );
    }

    if (!nomor || nomor.trim() === "") {
      return Response.json(
        { error: "Nomor peserta tidak boleh kosong" },
        { status: 400 }
      );
    }

    if (!asal_sekolah || asal_sekolah.trim() === "") {
      return Response.json(
        { error: "Asal sekolah tidak boleh kosong" },
        { status: 400 }
      );
    }

    // Cek apakah nomor sudah ada
    const [existingNomor] = await db.query(
      "SELECT id FROM participants WHERE nomor = ?",
      [nomor.trim()]
    );

    if (existingNomor.length > 0) {
      return Response.json(
        { error: "Nomor peserta sudah terdaftar" },
        { status: 400 }
      );
    }

    // Insert peserta baru
    const [result] = await db.query(
      "INSERT INTO participants (name, nomor, asal_sekolah) VALUES (?, ?, ?)",
      [name.trim(), nomor.trim(), asal_sekolah.trim()]
    );

    return Response.json({
      success: true,
      id: result.insertId,
      name: name.trim(),
      nomor: nomor.trim(),
      asal_sekolah: asal_sekolah.trim()
    });

  } catch (error) {
    console.error("Error adding participant:", error);
    return Response.json(
      { error: "Gagal menambahkan peserta" },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  try {
    const body = await request.json();
    const { participantId } = body;

    if (!participantId) {
      return Response.json(
        { error: "ID peserta tidak valid" },
        { status: 400 }
      );
    }

    // PERBAIKAN: Cek di participant_name, bukan participant_id
    const [participant] = await db.query(
      "SELECT name FROM participants WHERE id = ?",
      [participantId]
    );

    if (participant.length === 0) {
      return Response.json(
        { error: "Peserta tidak ditemukan" },
        { status: 404 }
      );
    }

    // Cek apakah peserta sudah menang (by name)
    const [winner] = await db.query(
      "SELECT id FROM winners WHERE participant_name = ?",
      [participant[0].name]
    );

    if (winner.length > 0) {
      return Response.json(
        { error: "Tidak dapat menghapus peserta yang sudah menang" },
        { status: 400 }
      );
    }

    // Hapus peserta
    await db.query("DELETE FROM participants WHERE id = ?", [participantId]);

    return Response.json({ success: true });

  } catch (error) {
    console.error("Error deleting participant:", error);
    return Response.json(
      { error: "Gagal menghapus peserta" },
      { status: 500 }
    );
  }
}