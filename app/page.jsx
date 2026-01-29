"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import WinnerModal from "@/components/WinnerModal";

export default function SlotSpinner() {
  const [participants, setParticipants] = useState([]);
  const [prizes, setPrizes] = useState([]);
  const [winners, setWinners] = useState([]);
  const [slotList, setSlotList] = useState([]);
  const [currentPrize, setCurrentPrize] = useState(null);

  const [scrollIndex, setScrollIndex] = useState(0);
  const [winnerSlotIndex, setWinnerSlotIndex] = useState(null);
  const [isSpinning, setIsSpinning] = useState(false);
  
  // State untuk WinnerModal
  const [showWinnerModal, setShowWinnerModal] = useState(false);
  const [winnerModalData, setWinnerModalData] = useState(null);

  const animationRef = useRef(null);
  const startTimeRef = useRef(null);
  const spinAudioRef = useRef(null);
  const winAudioRef = useRef(null);

  const ITEM_HEIGHT = 125;
  const VISIBLE_ITEMS = 3;
  const CENTER_INDEX = Math.floor(VISIBLE_ITEMS / 2);
  const LOOP_MULTIPLIER = 30;

  /* ============ INIT ============ */

  useEffect(() => {
    loadData();
    document.body.style.margin = "0";
    document.body.style.padding = "0";
    document.body.style.height = "100vh";
    document.documentElement.style.height = "100%";
  }, []);

  useEffect(() => {
    if (participants.length > 0 && !isSpinning && winnerSlotIndex === null) {
      buildSlot(participants);
    }
  }, [participants, isSpinning, winnerSlotIndex]);

  const loadData = () => {
    fetch("/api/participants")
      .then(res => res.json())
      .then(data => {
        setParticipants(data);
        buildSlot(data);
        // PERBAIKAN: Set scroll index ke posisi awal yang konsisten
        setScrollIndex(data.length * 10);
      });

    fetch("/api/prizes")
      .then(res => res.json())
      .then(data => {
        setPrizes(data);
        if (data.length > 0) {
          setCurrentPrize(data[0]);
        }
      });

    fetch("/api/winners")
      .then(res => res.json())
      .then(data => setWinners(Array.isArray(data) ? data : []));
  };

  const buildSlot = data => {
    if (data.length === 0) {
      setSlotList([]);
      return;
    }

    const looped = [];
    for (let i = 0; i < LOOP_MULTIPLIER; i++) {
      looped.push(...data);
    }
    setSlotList(looped);
    
    console.log("SlotList built with", looped.length, "items");
    console.log("Participants:", data.length);
  };

  /* ============ SPIN ============ */

  const startSpin = () => {
    if (isSpinning || participants.length === 0 || !currentPrize) return;

    setIsSpinning(true);
    setWinnerSlotIndex(null);
    setShowWinnerModal(false);

    if (spinAudioRef.current) {
      spinAudioRef.current.currentTime = 0;
      spinAudioRef.current.play().catch(e => console.log(e));
    }

    let winner;

    if (currentPrize.is_special && currentPrize.predefined_winner_id) {
      winner = participants.find(
        p => p.id === currentPrize.predefined_winner_id
      );
      
      if (!winner) {
        winner = participants[Math.floor(Math.random() * participants.length)];
      }
    } else {
      winner = participants[Math.floor(Math.random() * participants.length)];
    }

    console.log("=== SPIN CALCULATION START ===");
    console.log("Winner selected:", winner);

    const safeStart = participants.length * 15;
    const safeEnd = safeStart + participants.length * 5;
    const safeZone = slotList.slice(safeStart, safeEnd);
    
    console.log("Safe zone range:", safeStart, "-", safeEnd);
    console.log("Safe zone length:", safeZone.length);
    
    const indexInSafeZone = safeZone.findIndex(p => p.id === winner.id);
    
    if (indexInSafeZone === -1) {
      console.error("Winner not found in safe zone!");
      return;
    }
    
    const winnerIndexInSlotList = safeStart + indexInSafeZone;
    
    console.log("Winner index in safe zone:", indexInSafeZone);
    console.log("Winner absolute index in slotList:", winnerIndexInSlotList);
    console.log("Winner data at that index:", slotList[winnerIndexInSlotList]);

    const targetScrollIndex = winnerIndexInSlotList - CENTER_INDEX;
    
    console.log("Target scroll index:", targetScrollIndex);
    console.log("This means visible items will be indices:", targetScrollIndex, ",", targetScrollIndex+1, ",", targetScrollIndex+2);
    console.log("Winner at index", winnerIndexInSlotList, "should be at visible position", CENTER_INDEX);

    // PERBAIKAN: Pastikan startIndex selalu di posisi awal (participants.length * 10)
    const startIndex = participants.length * 10;
    setScrollIndex(startIndex); // Reset ke posisi awal sebelum spin
    
    const distance = targetScrollIndex - startIndex;

    console.log("Start scroll index (reset):", startIndex);
    console.log("Distance to travel:", distance);
    console.log("=== SPIN CALCULATION END ===");

    const duration = 5000;
    startTimeRef.current = performance.now();

    const animate = now => {
      const elapsed = now - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);

      const easeOut = 1 - Math.pow(1 - progress, 4);

      const current = startIndex + distance * easeOut;

      setScrollIndex(current);

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        cancelAnimationFrame(animationRef.current);
        finishSpin(winner, winnerIndexInSlotList, targetScrollIndex);
      }
    };

    animationRef.current = requestAnimationFrame(animate);
  };

  /* ============ FINISH ============ */

  const finishSpin = async (winner, winnerIndexInSlotList, targetScrollIndex) => {
    setScrollIndex(targetScrollIndex);
    setWinnerSlotIndex(winnerIndexInSlotList);
    setIsSpinning(false);

    console.log("=== FINISH SPIN ===");
    console.log("Final scroll index set to:", targetScrollIndex);
    console.log("Winner slot index:", winnerIndexInSlotList);
    console.log("Visible items should be:", targetScrollIndex, ",", targetScrollIndex+1, ",", targetScrollIndex+2);
    console.log("Winner should be at visible position 1 (center)");
    console.log("Winner name:", slotList[winnerIndexInSlotList]?.name);

    if (spinAudioRef.current) {
      spinAudioRef.current.pause();
      spinAudioRef.current.currentTime = 0;
    }

    if (winAudioRef.current) {
      winAudioRef.current.currentTime = 0;
      winAudioRef.current.play().catch(e => console.log(e));
    }

    // Delay popup longer so green highlight is visible for 2.5 seconds
    setTimeout(() => {
      // SET DATA UNTUK WINNER MODAL - DENGAN DATA LENGKAP
      setWinnerModalData({
        name: winner.name,
        nomor: winner.nomor || '-',
        asal_sekolah: winner.asal_sekolah || '-',
        prize: currentPrize.name
      });
      setShowWinnerModal(true);
      
      // Only update participants and prizes after popup shows
      setTimeout(() => {
        const newParticipants = participants.filter(p => p.id !== winner.id);
        setParticipants(newParticipants);
        
        // PERBAIKAN: Reset scroll index setelah update participants
        // Set ke posisi awal yang sesuai dengan jumlah participant baru
        if (newParticipants.length > 0) {
          setScrollIndex(newParticipants.length * 10);
        }
        
        const nextPrizes = prizes.filter(p => p.id !== currentPrize.id);
        setPrizes(nextPrizes);
        
        if (nextPrizes.length > 0) {
          setCurrentPrize(nextPrizes[0]);
        } else {
          setCurrentPrize(null);
        }
        
        // Reset winner index so slot can be rebuilt on next spin
        setWinnerSlotIndex(null);
      }, 500);
    }, 2500);

    await fetch("/api/winners", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        participantId: winner.id,
        prizeId: currentPrize.id
      })
    });

    // Reload winners untuk mendapatkan data lengkap dari database
    fetch("/api/winners")
      .then(res => res.json())
      .then(data => setWinners(Array.isArray(data) ? data : []));
  };

  /* ============ CLOSE WINNER MODAL ============ */
  const closeWinnerModal = () => {
    setShowWinnerModal(false);
    setWinnerModalData(null);
  };

  /* ============ UI ============ */

  const visibleStartIndex = Math.floor(scrollIndex);

  return (
    <div
      style={{
        padding: 40,
        fontFamily: "Arial, sans-serif",
        minHeight: "100vh",
        backgroundImage: "url('/background.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        boxSizing: "border-box"
      }}
    >
      <audio ref={spinAudioRef} src="/sounds/spin.mp3" />
      <audio ref={winAudioRef} src="/sounds/win.mp3" />

      {/* WINNER MODAL */}
      {showWinnerModal && winnerModalData && (
        <WinnerModal
          winner={winnerModalData}
          onClose={closeWinnerModal}
        />
      )}

      {/* HEADER */}
      <div style={{ textAlign: "center", marginBottom: 25 }}>

        {/* Logos */}
          <div style={{
            height: 100,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            filter: "drop-shadow(0 6px 12px rgba(0,0,0,0.25))"
          }}>
            <img
              src="/logos/ltb.png"
              alt="LTB"
              style={{ maxHeight: 100, maxWidth: 100 }}
            />
          </div>

        {/* Title */}
        <h1 style={{
          fontSize: 80,
          color: "white",
          margin: "10px 0 0 0",
          textShadow: "3px 3px 6px rgba(0,0,0,0.4)",
          fontWeight: "bold"
        }}>
          Yamaha Fazzio LTB With Tri 2026
        </h1>

        <p style={{
          color: "white",
          fontSize: 30,
          marginTop: 10,
          textShadow: "2px 2px 4px rgba(0,0,0,0.3)",
          fontWeight: "500"
        }}>
          Surabaya Series
        </p>

      </div>


      {/* Main Content */}
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        
        {/* Current Prize Display */}
        {currentPrize && (
          <div
            style={{
              textAlign: "center",
              margin: "5px 0",
              padding: 15,
              background: "linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)",
              color: "white",
              borderRadius: 15,
              fontSize: 45,
              fontWeight: "bold",
              boxShadow: "0 10px 30px rgba(0,0,0,0.3)"
            }}
          >
            Prize: {currentPrize.name}
          </div>
        )}

        {/* Slot Machine */}
        <div style={{ display: "flex", justifyContent: "center", marginTop: 40 }}>
          <div
            style={{
              height: ITEM_HEIGHT * VISIBLE_ITEMS,
              width: 700,
              overflow: "hidden",
              border: "10px solid #fbbf24",
              borderRadius: 25,
              position: "relative",
              marginBottom: 40,
              background: "#1a1a1a",
              boxShadow: "0 20px 50px rgba(0,0,0,0.4)"
            }}
          >
            {/* Center indicator */}
            <div style={{
              position: "absolute",
              top: ITEM_HEIGHT,
              left: 0,
              right: 0,
              height: ITEM_HEIGHT,
              border: "6px solid #fbbf24",
              borderLeft: "none",
              borderRight: "none",
              pointerEvents: "none",
              zIndex: 10,
              boxShadow: "inset 0 0 30px rgba(251, 191, 36, 0.5), 0 0 40px rgba(251, 191, 36, 0.6)",
              background: "linear-gradient(to right, rgba(251, 191, 36, 0.1), rgba(251, 191, 36, 0.2), rgba(251, 191, 36, 0.1))"
            }} />

            {/* Top gradient overlay */}
            <div style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: ITEM_HEIGHT,
              background: "linear-gradient(to bottom, #1a1a1a, transparent)",
              pointerEvents: "none",
              zIndex: 5
            }} />

            {/* Bottom gradient overlay */}
            <div style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: ITEM_HEIGHT,
              background: "linear-gradient(to top, #1a1a1a, transparent)",
              pointerEvents: "none",
              zIndex: 5
            }} />

            <div
              style={{
                transform: `translateY(-${scrollIndex * ITEM_HEIGHT}px)`,
                transition: "none"
              }}
            >
              {slotList.map((p, i) => {
                const isWinner = i === winnerSlotIndex;
                const isCenterSlot = i === visibleStartIndex + 1;
                
                return (
                  <div
                    key={i}
                    style={{
                      height: ITEM_HEIGHT,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: isWinner
                        ? "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)" 
                        : isCenterSlot && !isSpinning
                        ? "rgba(251, 191, 36, 0.15)"
                        : "#1a1a1a",
                      fontWeight: isWinner ? "bold" : "600",
                      fontSize: isWinner ? 60 : isCenterSlot ? 50 : 40,
                      borderBottom: "2px solid rgba(251, 191, 36, 0.2)",
                      color: isWinner ? "white" : isCenterSlot ? "#fbbf24" : "#94a3b8",
                      textShadow: isWinner 
                        ? "0 0 20px rgba(255,255,255,0.8), 0 0 40px rgba(34, 197, 94, 0.8)" 
                        : isCenterSlot 
                        ? "0 0 15px rgba(251, 191, 36, 0.8)"
                        : "none",
                      transition: "all 0.3s ease",
                      transform: isWinner ? "scale(1.05)" : isCenterSlot ? "scale(1.02)" : "scale(1)",
                      letterSpacing: isWinner ? 2 : 1
                    }}
                  >
                    {isWinner && <span style={{ marginRight: 15, fontSize: 36 }}>🏆</span>}
                    {p.name}
                    {isWinner && <span style={{ marginLeft: 15, fontSize: 36 }}>🏆</span>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Spin Button */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <button
            onClick={startSpin}
            disabled={isSpinning || participants.length === 0 || !currentPrize}
            style={{
              padding: "20px 60px",
              fontSize: 28,
              fontWeight: "bold",
              cursor:
                isSpinning || participants.length === 0 || !currentPrize
                  ? "not-allowed"
                  : "pointer",
              background:
                isSpinning || participants.length === 0 || !currentPrize
                  ? "#94a3b8"
                  : "linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)",
              color: "white",
              border: "none",
              borderRadius: 50,
              boxShadow: "0 8px 25px rgba(0,0,0,0.3)",
              transition: "all 0.3s",
              textTransform: "uppercase",
              letterSpacing: 3,
              outline: "none"
            }}
            onMouseOver={e => {
              if (!isSpinning && participants.length > 0 && currentPrize) {
                e.target.style.transform = "scale(1.1)";
                e.target.style.boxShadow = "0 12px 35px rgba(0,0,0,0.4)";
              }
            }}
            onMouseOut={e => {
              e.target.style.transform = "scale(1)";
              e.target.style.boxShadow = "0 8px 25px rgba(0,0,0,0.3)";
            }}
          >
            {isSpinning ? "SPINNING..." : "SPIN!"}
          </button>
        </div>

        {/* Two Column Layout */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 30, marginTop: 150 }}>
          
          {/* Winners List */}
          <div
            style={{
              background: "white",
              padding: 30,
              borderRadius: 15,
              boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
            }}
          >
            <h2 style={{ color: "#1e40af", marginTop: 0, fontSize: 28, borderBottom: "3px solid #fbbf24", paddingBottom: 10 }}>
              Daftar Pemenang
            </h2>

            {winners.length === 0 && (
              <p style={{ color: "#64748b", fontSize: 16 }}>Belum ada pemenang</p>
            )}

            <div style={{ display: "grid", gap: 12 }}>
              {winners.map((w, i) => (
                <div
                  key={i}
                  style={{
                    padding: 15,
                    background: "linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)",
                    borderLeft: "5px solid #f59e0b",
                    borderRadius: 8,
                    transition: "transform 0.2s",
                    cursor: "default"
                  }}
                  onMouseOver={e => {
                    e.currentTarget.style.transform = "translateX(5px)";
                  }}
                  onMouseOut={e => {
                    e.currentTarget.style.transform = "translateX(0)";
                  }}
                >
                  <div style={{ 
                    display: "flex", 
                    justifyContent: "space-between", 
                    alignItems: "center",
                    marginBottom: 8
                  }}>
                    <span style={{ fontSize: 18, fontWeight: "bold", color: "#78350f" }}>
                      {i + 1}. {w.name}
                    </span>
                    <span
                      style={{
                        fontSize: 14,
                        color: "#92400e",
                        background: "white",
                        padding: "5px 15px",
                        borderRadius: 20,
                        fontWeight: "bold"
                      }}
                    >
                      {w.prize_name}
                    </span>
                  </div>
                  <div style={{ 
                    fontSize: 13, 
                    color: "#92400e",
                    display: "flex",
                    gap: 15
                  }}>
                    <span>Nomor {w.nomor || '-'}</span>
                    <span>Asal {w.asal_sekolah || '-'}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Remaining Prizes */}
          <div
            style={{
              background: "white",
              padding: 30,
              borderRadius: 15,
              boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
            }}
          >
            <h3 style={{ color:"#1e40af", marginTop: 0, fontSize: 28, borderBottom: "3px solid #fbbf24", paddingBottom: 10 }}>
              Hadiah Tersisa
            </h3>
            
            {prizes.length === 0 ? (
              <p style={{ color: "#64748b", fontSize: 16 }}>Semua hadiah sudah dibagikan!</p>
            ) : (
              <div style={{ display: "grid", gap: 12 }}>
                {prizes.map((prize, index) => (
                  <div
                    key={prize.id}
                    style={{
                      padding: 15,
                      background: index === 0 
                        ? "linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)"
                        : "#f1f5f9",
                      border: index === 0 ? "3px solid #3b82f6" : "2px solid #cbd5e1",
                      borderRadius: 10,
                      fontSize: 18,
                      fontWeight: index === 0 ? "bold" : "normal",
                      color: "#1e293b",
                      display: "flex",
                      alignItems: "center",
                      gap: 10
                    }}
                  >
                    {index === 0 && <span style={{ fontSize: 24 }}>👉</span>}
                    <span>{prize.name}</span>
                    {index === 0 && (
                      <span style={{
                        marginLeft: "auto",
                        fontSize: 12,
                        background: "#3b82f6",
                        color: "white",
                        padding: "3px 10px",
                        borderRadius: 10
                      }}>
                        NEXT
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* All prizes distributed message */}
        {participants.length === 0 && prizes.length === 0 && (
          <div
            style={{
              marginTop: 50,
              textAlign: "center",
              padding: 50,
              background: "white",
              borderRadius: 20,
              boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
            }}
          >
            <h2 style={{ fontSize: 48, color: "#22c55e", margin: 0 }}>
              CONGRATULATION!
            </h2>
            <p style={{ fontSize: 24, color: "#64748b", marginTop: 15 }}>
              Semua hadiah sudah dibagikan kepada pemenang!
            </p>
          </div>
        )}

        {/* Admin Link (Hidden) */}
        <div style={{ marginTop: 50, textAlign: "center" }}>
          <Link 
            href="/admin"
            style={{
              color: "rgba(255,255,255,0.3)",
              fontSize: 12,
              textDecoration: "none",
              transition: "color 0.3s"
            }}
            onMouseOver={e => {
              e.target.style.color = "rgba(255,255,255,0.6)";
            }}
            onMouseOut={e => {
              e.target.style.color = "rgba(255,255,255,0.3)";
            }}
          >
            Admin Panel
          </Link>
        </div>
      </div>
    </div>
  );
}