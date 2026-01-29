"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function AdminPanel() {
  const [participants, setParticipants] = useState([]);
  const [prizes, setPrizes] = useState([]);
  const [winners, setWinners] = useState([]);
  
  const [selectedPrizeForAdmin, setSelectedPrizeForAdmin] = useState("");
  const [selectedWinnerForAdmin, setSelectedWinnerForAdmin] = useState("");

  // State untuk tambah peserta
  const [newParticipantName, setNewParticipantName] = useState("");
  const [newParticipantNomor, setNewParticipantNomor] = useState("");
  const [newParticipantSekolah, setNewParticipantSekolah] = useState("");
  const [isAddingParticipant, setIsAddingParticipant] = useState(false);

  useEffect(() => {
    loadData();
    document.body.style.margin = "0";
    document.body.style.padding = "0";
    document.body.style.height = "100vh";
    document.documentElement.style.height = "100%";
  }, []);

  const loadData = () => {
    fetch("/api/participants")
      .then(res => res.json())
      .then(data => setParticipants(data));

    fetch("/api/prizes")
      .then(res => res.json())
      .then(data => setPrizes(data));

    fetch("/api/winners")
      .then(res => res.json())
      .then(data => setWinners(Array.isArray(data) ? data : []));
  };

  const handleAddParticipant = async () => {
    if (!newParticipantName.trim()) {
      alert("Nama peserta tidak boleh kosong!");
      return;
    }

    if (!newParticipantNomor.trim()) {
      alert("Nomor peserta tidak boleh kosong!");
      return;
    }

    if (!newParticipantSekolah.trim()) {
      alert("Asal sekolah tidak boleh kosong!");
      return;
    }

    setIsAddingParticipant(true);

    try {
      const response = await fetch("/api/participants", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          name: newParticipantName.trim(),
          nomor: newParticipantNomor.trim(),
          asal_sekolah: newParticipantSekolah.trim()
        })
      });

      const data = await response.json();

      if (response.ok) {
        alert("Peserta berhasil ditambahkan!");
        setNewParticipantName("");
        setNewParticipantNomor("");
        setNewParticipantSekolah("");
        loadData();
      } else {
        alert(data.error || "Gagal menambahkan peserta");
      }
    } catch (error) {
      alert("Gagal menambahkan peserta");
      console.error(error);
    } finally {
      setIsAddingParticipant(false);
    }
  };

  const handleDeleteParticipant = async (participantId, participantName) => {
    if (!confirm(`Apakah Anda yakin ingin menghapus peserta "${participantName}"?`)) {
      return;
    }

    try {
      const response = await fetch("/api/participants", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ participantId })
      });

      const data = await response.json();

      if (response.ok) {
        alert("Peserta berhasil dihapus!");
        loadData();
      } else {
        alert(data.error || "Gagal menghapus peserta");
      }
    } catch (error) {
      alert("Gagal menghapus peserta");
      console.error(error);
    }
  };

  // FUNGSI BARU: Hapus Pemenang
  const handleDeleteWinner = async (winnerId, winnerName, prizeName) => {
    if (!confirm(`Apakah Anda yakin ingin menghapus pemenang "${winnerName}" (${prizeName})?\n\nPeringatan: Peserta dan hadiah akan dikembalikan ke daftar!`)) {
      return;
    }

    try {
      const response = await fetch("/api/winners", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ winnerId })
      });

      const data = await response.json();

      if (response.ok) {
        alert("Pemenang berhasil dihapus! Peserta dan hadiah telah dikembalikan.");
        loadData();
      } else {
        alert(data.error || "Gagal menghapus pemenang");
      }
    } catch (error) {
      alert("Gagal menghapus pemenang");
      console.error(error);
    }
  };

  const handleSetPredefinedWinner = async () => {
    if (!selectedPrizeForAdmin || !selectedWinnerForAdmin) {
      alert("Pilih hadiah dan pemenang!");
      return;
    }

    try {
      await fetch("/api/prizes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prizeId: parseInt(selectedPrizeForAdmin),
          participantId: parseInt(selectedWinnerForAdmin)
        })
      });

      alert("Pemenang berhasil diatur!");
      loadData();
      setSelectedPrizeForAdmin("");
      setSelectedWinnerForAdmin("");
    } catch (error) {
      alert("Gagal mengatur pemenang");
    }
  };

  const handleRemovePredefinedWinner = async prizeId => {
    try {
      await fetch("/api/prizes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prizeId: prizeId,
          participantId: null
        })
      });

      alert("Pemenang yang sudah diatur telah dihapus!");
      loadData();
    } catch (error) {
      alert("Gagal menghapus pemenang");
    }
  };

  const specialPrizes = prizes.filter(p => p.is_special);
  const allPrizes = prizes;

  return (
    <div style={{ 
      padding: 40, 
      fontFamily: "Arial, sans-serif", 
      minHeight: "100vh", 
      background: "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)" 
    }}>
      {/* Header */}
      <div style={{ maxWidth: 1200, margin: "0" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 30 }}>
          <h1 style={{ fontSize: 36, color: "white", margin: 0 }}>
            Panel Admin
          </h1>
          <Link 
            href="/"
            style={{
              padding: "10px 20px",
              background: "#3b82f6",
              color: "white",
              textDecoration: "none",
              borderRadius: 8,
              fontWeight: "bold",
              transition: "all 0.3s"
            }}
            onMouseOver={e => {
              e.target.style.background = "#2563eb";
            }}
            onMouseOut={e => {
              e.target.style.background = "#3b82f6";
            }}
          >
            Kembali ke Undian
          </Link>
        </div>

        {/* Stats Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20, marginBottom: 40 }}>
          <div style={{
            background: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
            padding: 20,
            borderRadius: 12,
            color: "white"
          }}>
            <div style={{ fontSize: 14, opacity: 0.9 }}>Total Hadiah</div>
            <div style={{ fontSize: 32, fontWeight: "bold", marginTop: 5 }}>{allPrizes.length}</div>
          </div>
          
          <div style={{
            background: "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)",
            padding: 20,
            borderRadius: 12,
            color: "white"
          }}>
            <div style={{ fontSize: 14, opacity: 0.9 }}>Pemenang</div>
            <div style={{ fontSize: 32, fontWeight: "bold", marginTop: 5 }}>{winners.length}</div>
          </div>
          
          <div style={{
            background: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
            padding: 20,
            borderRadius: 12,
            color: "white"
          }}>
            <div style={{ fontSize: 14, opacity: 0.9 }}>Peserta Tersisa</div>
            <div style={{ fontSize: 32, fontWeight: "bold", marginTop: 5 }}>{participants.length}</div>
          </div>
          
          <div style={{
            background: "linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)",
            padding: 20,
            borderRadius: 12,
            color: "white"
          }}>
            <div style={{ fontSize: 14, opacity: 0.9 }}>Hadiah Tersisa</div>
            <div style={{ fontSize: 32, fontWeight: "bold", marginTop: 5 }}>{prizes.length}</div>
          </div>
        </div>

        {/* Tambah Peserta Baru */}
        <div
          style={{
            background: "white",
            padding: 40,
            borderRadius: 15,
            boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
            marginBottom: 30
          }}
        >
          <h2 style={{ color: "#1e293b", marginTop: 0, fontSize: 28, borderBottom: "3px solid #22c55e", paddingBottom: 15 }}>
            Tambah Peserta Baru
          </h2>
          
          <div style={{
            background: "#dcfce7",
            padding: 15,
            borderRadius: 8,
            marginBottom: 25,
            borderLeft: "4px solid #22c55e"
          }}>
            <p style={{ margin: 0, color: "#166534", fontSize: 14 }}>
              <strong>Info:</strong> Tambahkan peserta baru dengan data lengkap. Semua field wajib diisi.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 15, marginBottom: 20 }}>
            <div>
              <label style={{ display: "block", marginBottom: 8, fontWeight: "bold", color: "#1e293b" }}>
                Nama Lengkap:
              </label>
              <input
                type="text"
                value={newParticipantName}
                onChange={e => setNewParticipantName(e.target.value)}
                placeholder="Contoh: Ahmad Rizki"
                style={{
                  padding: 12,
                  fontSize: 16,
                  width: "100%",
                  borderRadius: 8,
                  border: "2px solid #e2e8f0",
                  background: "white",
                  color: "#1e293b",
                  outline: "none"
                }}
                onFocus={e => {
                  e.target.style.border = "2px solid #22c55e";
                }}
                onBlur={e => {
                  e.target.style.border = "2px solid #e2e8f0";
                }}
              />
            </div>

            <div>
              <label style={{ display: "block", marginBottom: 8, fontWeight: "bold", color: "#1e293b" }}>
                Nomor Peserta:
              </label>
              <input
                type="text"
                value={newParticipantNomor}
                onChange={e => setNewParticipantNomor(e.target.value)}
                placeholder="Contoh: 001"
                style={{
                  padding: 12,
                  fontSize: 16,
                  width: "100%",
                  borderRadius: 8,
                  border: "2px solid #e2e8f0",
                  background: "white",
                  color: "#1e293b",
                  outline: "none"
                }}
                onFocus={e => {
                  e.target.style.border = "2px solid #22c55e";
                }}
                onBlur={e => {
                  e.target.style.border = "2px solid #e2e8f0";
                }}
              />
            </div>

            <div>
              <label style={{ display: "block", marginBottom: 8, fontWeight: "bold", color: "#1e293b" }}>
                Asal Sekolah:
              </label>
              <input
                type="text"
                value={newParticipantSekolah}
                onChange={e => setNewParticipantSekolah(e.target.value)}
                placeholder="Contoh: SMA Negeri 1"
                style={{
                  padding: 12,
                  fontSize: 16,
                  width: "100%",
                  borderRadius: 8,
                  border: "2px solid #e2e8f0",
                  background: "white",
                  color: "#1e293b",
                  outline: "none"
                }}
                onFocus={e => {
                  e.target.style.border = "2px solid #22c55e";
                }}
                onBlur={e => {
                  e.target.style.border = "2px solid #e2e8f0";
                }}
              />
            </div>
          </div>

          <button
            onClick={handleAddParticipant}
            disabled={isAddingParticipant}
            style={{
              padding: "16px 30px",
              fontSize: 16,
              background: isAddingParticipant 
                ? "#cbd5e1" 
                : "#22c55e",
              color: "white",
              border: "none",
              borderRadius: 12,
              cursor: isAddingParticipant ? "not-allowed" : "pointer",
              fontWeight: "bold",
              transition: "all 0.3s",
              whiteSpace: "nowrap"
            }}
            onMouseOver={e => {
              if (!isAddingParticipant) {
                e.target.style.background = "#16a34a";
              }
            }}
            onMouseOut={e => {
              if (!isAddingParticipant) {
                e.target.style.background = "#22c55e";
              }
            }}
          >
            {isAddingParticipant ? "Menambahkan..." : "Tambah Peserta"}
          </button>
        </div>

        {/* Main Admin Panel */}
        <div
          style={{
            background: "white",
            padding: 40,
            borderRadius: 15,
            boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
            marginBottom: 30
          }}
        >
          <h2 style={{ color: "#1e293b", marginTop: 0, fontSize: 28, borderBottom: "3px solid #fbbf24", paddingBottom: 15 }}>
            Atur Pemenang Hadiah Spesial
          </h2>
          
          <div style={{
            background: "#fef3c7",
            padding: 15,
            borderRadius: 8,
            marginBottom: 25,
            borderLeft: "4px solid #f59e0b"
          }}>
            <p style={{ margin: 0, color: "#78350f", fontSize: 14 }}>
              <strong>Catatan:</strong> Hanya iPhone 16 dan Yamaha Fazzio yang bisa diatur pemenangnya. 
              Smartwatch dan Smartphone akan selalu random.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
            <div>
              <label style={{ display: "block", marginBottom: 8, fontWeight: "bold", color: "#1e293b" }}>
                Pilih Hadiah:
              </label>
              <select
                value={selectedPrizeForAdmin}
                onChange={e => setSelectedPrizeForAdmin(e.target.value)}
                style={{
                  padding: 12,
                  fontSize: 16,
                  width: "100%",
                  borderRadius: 8,
                  border: "2px solid #e2e8f0",
                  background: "white",
                  color: "#1e293b"
                }}
              >
                <option value="">-- Pilih Hadiah --</option>
                {specialPrizes.map(prize => (
                  <option key={prize.id} value={prize.id}>
                    {prize.name}
                    {prize.predefined_winner_name
                      ? ` (Saat ini: ${prize.predefined_winner_name})`
                      : " (Belum diatur)"}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: "block", marginBottom: 8, fontWeight: "bold", color: "#1e293b" }}>
                Pilih Pemenang:
              </label>
              <select
                value={selectedWinnerForAdmin}
                onChange={e => setSelectedWinnerForAdmin(e.target.value)}
                style={{
                  padding: 12,
                  fontSize: 16,
                  width: "100%",
                  borderRadius: 8,
                  border: "2px solid #e2e8f0",
                  background: "white",
                  color: "#1e293b"
                }}
              >
                <option value="">-- Pilih Peserta --</option>
                {participants.map(p => (
                  <option key={p.id} value={p.id}>
                    {p.name} - No. {p.nomor} ({p.asal_sekolah})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            onClick={handleSetPredefinedWinner}
            style={{
              padding: "16px 30px",
              fontSize: 16,
              background: "#059669",
              color: "white",
              border: "none",
              borderRadius: 12,
              cursor: "pointer",
              fontWeight: "bold",
              transition: "all 0.3s"
            }}
            onMouseOver={e => {
              e.target.style.background = "#047857";
            }}
            onMouseOut={e => {
              e.target.style.background = "#059669";
            }}
          >
            Atur Pemenang
          </button>
        </div>

        {/* Two Column Layout */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 30 }}>
          
          {/* Current Settings */}
          <div
            style={{
              background: "white",
              padding: 30,
              borderRadius: 15,
              boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
            }}
          >
            <h3 style={{ color: "#1e293b", marginTop: 0, fontSize: 24, borderBottom: "3px solid #fbbf24", paddingBottom: 10 }}>
              Pemenang yang Sudah Diatur
            </h3>
            
            {specialPrizes.filter(p => p.predefined_winner_name).length === 0 ? (
              <div style={{
                padding: 30,
                textAlign: "center",
                color: "#64748b",
                background: "#f1f5f9",
                borderRadius: 8
              }}>
                <p style={{ fontSize: 16, margin: 0 }}>Belum ada pemenang yang diatur</p>
              </div>
            ) : (
              <div style={{ display: "grid", gap: 12 }}>
                {specialPrizes
                  .filter(p => p.predefined_winner_name)
                  .map(prize => (
                    <div
                      key={prize.id}
                      style={{
                        padding: 15,
                        background: "linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)",
                        borderRadius: 8,
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        border: "2px solid #3b82f6"
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: "bold", fontSize: 16, color: "#1e40af" }}>
                          {prize.name}
                        </div>
                        <div style={{ fontSize: 14, color: "#64748b", marginTop: 3 }}>
                          → {prize.predefined_winner_name}
                        </div>
                      </div>
                      <button
                        onClick={() => handleRemovePredefinedWinner(prize.id)}
                        style={{
                          padding: "4px 12px",
                          background: "#ef4444",
                          color: "white",
                          border: "none",
                          borderRadius: 12,
                          cursor: "pointer",
                          fontSize: 12,
                          fontWeight: "bold",
                          transition: "all 0.3s"
                        }}
                        onMouseOver={e => {
                          e.target.style.background = "#dc2626";
                        }}
                        onMouseOut={e => {
                          e.target.style.background = "#ef4444";
                        }}
                      >
                        Hapus
                      </button>
                    </div>
                  ))}
              </div>
            )}
          </div>

          {/* All Prizes Status */}
          <div
            style={{
              background: "white",
              padding: 30,
              borderRadius: 15,
              boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
            }}
          >
            <h3 style={{ color: "#1e293b", marginTop: 0, fontSize: 24, borderBottom: "3px solid #fbbf24", paddingBottom: 10 }}>
              Status Semua Hadiah
            </h3>
            
            {allPrizes.length === 0 ? (
              <div style={{
                padding: 30,
                textAlign: "center",
                color: "#64748b",
                background: "#f1f5f9",
                borderRadius: 8
              }}>
                <p style={{ fontSize: 16, margin: 0 }}>Semua hadiah sudah dibagikan!</p>
              </div>
            ) : (
              <div style={{ display: "grid", gap: 12 }}>
                {allPrizes.map(prize => (
                  <div
                    key={prize.id}
                    style={{
                      padding: 15,
                      background: prize.is_special ? "#fef3c7" : "#f1f5f9",
                      borderRadius: 8,
                      border: prize.is_special ? "2px solid #f59e0b" : "2px solid #cbd5e1"
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div>
                        <div style={{ fontWeight: "bold", fontSize: 16, color: "#1e293b" }}>
                          {prize.name}
                        </div>
                        <div style={{ fontSize: 12, color: "#64748b", marginTop: 3 }}>
                          {prize.is_special ? (
                            prize.predefined_winner_name 
                              ? `Diatur: ${prize.predefined_winner_name}`
                              : "Bisa diatur (belum diatur)"
                          ) : (
                            "Random (tidak bisa diatur)"
                          )}
                        </div>
                      </div>
                      <span style={{
                        fontSize: 12,
                        padding: "4px 12px",
                        background: prize.is_special ? "#f59e0b" : "#94a3b8",
                        color: "white",
                        borderRadius: 12,
                        fontWeight: "bold"
                      }}>
                        {prize.is_special ? "SPESIAL" : "RANDOM"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Winners Table - DENGAN TOMBOL HAPUS */}
        <div
          style={{
            background: "white",
            padding: 30,
            borderRadius: 15,
            boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
            marginTop: 30
          }}
        >
          <div style={{ 
            display: "flex", 
            justifyContent: "space-between", 
            alignItems: "center",
            marginBottom: 20
          }}>
            <h3 style={{ color: "#1e293b", margin: 0, fontSize: 24, borderBottom: "3px solid #fbbf24", paddingBottom: 10, flex: 1 }}>
              Daftar Pemenang ({winners.length})
            </h3>
            {winners.length > 0 && (
              <div style={{
                background: "#fee2e2",
                padding: "8px 15px",
                borderRadius: 8,
                fontSize: 13,
                color: "#991b1b",
                fontWeight: "500"
              }}>
                ⚠️ Hapus pemenang akan mengembalikan peserta & hadiah
              </div>
            )}
          </div>
          
          {winners.length === 0 ? (
            <div style={{
              padding: 30,
              textAlign: "center",
              color: "#64748b",
              background: "#f1f5f9",
              borderRadius: 8
            }}>
              <p style={{ fontSize: 16, margin: 0 }}>Belum ada pemenang</p>
            </div>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ background: "#f1f5f9" }}>
                    <th style={{ padding: 12, textAlign: "left", borderBottom: "2px solid #cbd5e1" }}>No</th>
                    <th style={{ padding: 12, textAlign: "left", borderBottom: "2px solid #cbd5e1" }}>Nama Pemenang</th>
                    <th style={{ padding: 12, textAlign: "left", borderBottom: "2px solid #cbd5e1" }}>Nomor</th>
                    <th style={{ padding: 12, textAlign: "left", borderBottom: "2px solid #cbd5e1" }}>Asal Sekolah</th>
                    <th style={{ padding: 12, textAlign: "left", borderBottom: "2px solid #cbd5e1" }}>Hadiah</th>
                    <th style={{ padding: 12, textAlign: "left", borderBottom: "2px solid #cbd5e1" }}>Waktu</th>
                    <th style={{ padding: 12, textAlign: "center", borderBottom: "2px solid #cbd5e1", width: "100px" }}>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {winners.map((w, i) => (
                    <tr key={w.id || i} style={{ borderBottom: "1px solid #e2e8f0" }}>
                      <td style={{ padding: 12 }}>{i + 1}</td>
                      <td style={{ padding: 12, fontWeight: "bold" }}>{w.name}</td>
                      <td style={{ padding: 12 }}>{w.nomor || '-'}</td>
                      <td style={{ padding: 12 }}>{w.asal_sekolah || '-'}</td>
                      <td style={{ padding: 12 }}>
                        <span style={{
                          background: "#fef3c7",
                          padding: "4px 12px",
                          borderRadius: 12,
                          fontSize: 14,
                          color: "#78350f",
                          fontWeight: "bold"
                        }}>
                          {w.prize_name}
                        </span>
                      </td>
                      <td style={{ padding: 12, color: "#64748b", fontSize: 14 }}>
                        {w.won_at ? new Date(w.won_at).toLocaleString('id-ID') : '-'}
                      </td>
                      <td style={{ padding: 12, textAlign: "center" }}>
                        <button
                          onClick={() => handleDeleteWinner(w.id, w.name, w.prize_name)}
                          style={{
                            padding: "6px 14px",
                            background: "#ef4444",
                            color: "white",
                            border: "none",
                            borderRadius: 8,
                            cursor: "pointer",
                            fontSize: 12,
                            fontWeight: "bold",
                            transition: "all 0.2s"
                          }}
                          onMouseOver={e => {
                            e.target.style.background = "#dc2626";
                            e.target.style.transform = "scale(1.05)";
                          }}
                          onMouseOut={e => {
                            e.target.style.background = "#ef4444";
                            e.target.style.transform = "scale(1)";
                          }}
                        >
                          Hapus
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Participants List */}
        <div
          style={{
            background: "white",
            padding: 30,
            borderRadius: 15,
            boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
            marginTop: 30
          }}
        >
          <h3 style={{ color: "#1e293b", marginTop: 0, fontSize: 24, borderBottom: "3px solid #fbbf24", paddingBottom: 10 }}>
            Peserta yang Tersisa ({participants.length})
          </h3>
          
          {participants.length === 0 ? (
            <div style={{
              padding: 30,
              textAlign: "center",
              color: "#64748b",
              background: "#f1f5f9",
              borderRadius: 8
            }}>
              <p style={{ fontSize: 16, margin: 0 }}>Semua peserta sudah menang!</p>
            </div>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ background: "#f1f5f9" }}>
                    <th style={{ padding: 12, textAlign: "left", borderBottom: "2px solid #cbd5e1", width: "60px" }}>No</th>
                    <th style={{ padding: 12, textAlign: "left", borderBottom: "2px solid #cbd5e1" }}>Nama Lengkap</th>
                    <th style={{ padding: 12, textAlign: "left", borderBottom: "2px solid #cbd5e1" }}>Nomor</th>
                    <th style={{ padding: 12, textAlign: "left", borderBottom: "2px solid #cbd5e1" }}>Asal Sekolah</th>
                    <th style={{ padding: 12, textAlign: "center", borderBottom: "2px solid #cbd5e1", width: "100px" }}>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {participants.map((p, i) => (
                    <tr key={p.id} style={{ borderBottom: "1px solid #e2e8f0" }}>
                      <td style={{ padding: 12 }}>{i + 1}</td>
                      <td style={{ padding: 12, fontWeight: "bold" }}>{p.name}</td>
                      <td style={{ padding: 12 }}>
                        <span style={{
                          background: "#dbeafe",
                          padding: "4px 8px",
                          borderRadius: 6,
                          fontSize: 13,
                          color: "#1e40af",
                          fontWeight: "500"
                        }}>
                          {p.nomor}
                        </span>
                      </td>
                      <td style={{ padding: 12, color: "#64748b" }}>{p.asal_sekolah}</td>
                      <td style={{ padding: 12, textAlign: "center" }}>
                        <button
                          onClick={() => handleDeleteParticipant(p.id, p.name)}
                          style={{
                            padding: "6px 14px",
                            background: "#ef4444",
                            color: "white",
                            border: "none",
                            borderRadius: 8,
                            cursor: "pointer",
                            fontSize: 12,
                            fontWeight: "bold",
                            transition: "all 0.2s"
                          }}
                          onMouseOver={e => {
                            e.target.style.background = "#dc2626";
                          }}
                          onMouseOut={e => {
                            e.target.style.background = "#ef4444";
                          }}
                        >
                          Hapus
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}