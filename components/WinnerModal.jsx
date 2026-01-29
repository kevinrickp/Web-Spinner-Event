export default function WinnerModal({ winner, onClose }) {
  if (!winner) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        background: "rgba(0, 0, 0, 0.9)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999,
        animation: "fadeIn 0.3s ease"
      }}
      onClick={onClose}
    >
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { 
            transform: translateY(50px);
            opacity: 0;
          }
          to { 
            transform: translateY(0);
            opacity: 1;
          }
        }
        @keyframes confetti {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
        }
      `}</style>

      {/* Confetti Effect */}
      {[...Array(50)].map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: "-10px",
            left: `${Math.random() * 100}%`,
            width: "10px",
            height: "10px",
            background: ["#fbbf24", "#f59e0b", "#22c55e", "#3b82f6", "#ef4444"][i % 5],
            animation: `confetti ${2 + Math.random() * 3}s linear ${Math.random() * 0.5}s infinite`,
            borderRadius: "50%",
            opacity: 0.8
          }}
        />
      ))}

      {/* Winner Card */}
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: "linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)",
          padding: 40,
          borderRadius: 30,
          boxShadow: "0 20px 60px rgba(0, 0, 0, 0.5)",
          textAlign: "center",
          maxWidth: 1000,
          animation: "slideUp 0.5s ease",
          border: "5px solid #f59e0b",
          position: "relative"
        }}
      >
        {/* Trophy Icon */}
        <div
          style={{
            fontSize: 80,
            marginBottom: 20,
            animation: "bounce 1s infinite"
          }}
        >
          🏆
        </div>

        <style>{`
          @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-20px); }
          }
        `}</style>

        <h1
          style={{
            fontSize: 48,
            color: "#78350f",
            margin: "0 0 30px 0",
            fontWeight: "bold",
            textShadow: "2px 2px 4px rgba(0,0,0,0.1)"
          }}
        >
          CONGRATULATION!
        </h1>

        {/* Winner Info Card */}
        <div
          style={{
            background: "white",
            padding: 30,
            borderRadius: 20,
            marginBottom: 30,
            boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
          }}
        >
          {/* Nama */}
          <div style={{ marginBottom: 20 }}>
            <div
              style={{
                fontSize: 20,
                color: "#64748b",
                marginBottom: 5,
                fontWeight: "600"
              }}
            >
              Pemenang
            </div>
            <div
              style={{
                fontSize: 40,
                color: "#1e293b",
                fontWeight: "bold",
                lineHeight: 1.2
              }}
            >
              {winner.name}
            </div>
          </div>

          {/* Nomor & Sekolah */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 15,
              marginBottom: 20
            }}
          >
            <div
              style={{
                background: "#dbeafe",
                padding: 15,
                borderRadius: 12,
                border: "2px solid #3b82f6"
              }}
            >
              <div style={{ fontSize: 12, color: "#1e40af", marginBottom: 5 }}>
                Nomor
              </div>
              <div
                style={{
                  fontSize: 24,
                  color: "#1e40af",
                  fontWeight: "bold"
                }}
              >
                {winner.nomor}
              </div>
            </div>

            <div
              style={{
                background: "#dcfce7",
                padding: 15,
                borderRadius: 12,
                border: "2px solid #22c55e"
              }}
            >
              <div style={{ fontSize: 12, color: "#166534", marginBottom: 5 }}>
                Asal
              </div>
              <div
                style={{
                  fontSize: 24,
                  color: "#166534",
                  fontWeight: "bold",
                  lineHeight: 1.3
                }}
              >
                {winner.asal_sekolah}
              </div>
            </div>
          </div>

          {/* Prize */}
          <div
            style={{
              background: "linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)",
              padding: 20,
              borderRadius: 15,
              marginTop: 20
            }}
          >
            <div
              style={{
                fontSize: 14,
                color: "white",
                marginBottom: 5,
                fontWeight: "600"
              }}
            >
              Hadiah
            </div>
            <div
              style={{
                fontSize: 40,
                color: "white",
                fontWeight: "bold"
              }}
            >
              {winner.prize}
            </div>
          </div>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            padding: "15px 40px",
            fontSize: 18,
            background: "#22c55e",
            color: "white",
            border: "none",
            borderRadius: 12,
            cursor: "pointer",
            fontWeight: "bold",
            transition: "all 0.3s",
            boxShadow: "0 4px 15px rgba(34, 197, 94, 0.4)"
          }}
          onMouseOver={e => {
            e.target.style.background = "#16a34a";
            e.target.style.transform = "scale(1.05)";
          }}
          onMouseOut={e => {
            e.target.style.background = "#22c55e";
            e.target.style.transform = "scale(1)";
          }}
        >
          Tutup
        </button>
      </div>
    </div>
  );
}