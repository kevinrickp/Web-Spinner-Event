module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/app/page.jsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SlotSpinner
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/styled-jsx/style.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
"use client";
;
;
;
;
function SlotSpinner() {
    const [participants, setParticipants] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [prizes, setPrizes] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [winners, setWinners] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [slotList, setSlotList] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [currentPrize, setCurrentPrize] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [scrollIndex, setScrollIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [winnerSlotIndex, setWinnerSlotIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isSpinning, setIsSpinning] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    // State untuk popup
    const [showPopup, setShowPopup] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [popupWinner, setPopupWinner] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const animationRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const startTimeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const spinAudioRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const winAudioRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const ITEM_HEIGHT = 120; // Increased from 80 to 120 for better visibility
    const VISIBLE_ITEMS = 3;
    const CENTER_INDEX = Math.floor(VISIBLE_ITEMS / 2);
    const LOOP_MULTIPLIER = 30;
    /* ============ INIT ============ */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        loadData();
        document.body.style.margin = "0";
        document.body.style.padding = "0";
        document.body.style.height = "100vh";
        document.documentElement.style.height = "100%";
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (participants.length > 0 && !isSpinning && winnerSlotIndex === null) {
            buildSlot(participants);
        }
    }, [
        participants,
        isSpinning,
        winnerSlotIndex
    ]);
    const loadData = ()=>{
        fetch("/api/participants").then((res)=>res.json()).then((data)=>{
            setParticipants(data);
            buildSlot(data);
            setScrollIndex(data.length * 10);
        });
        fetch("/api/prizes").then((res)=>res.json()).then((data)=>{
            setPrizes(data);
            if (data.length > 0) {
                setCurrentPrize(data[0]);
            }
        });
        fetch("/api/winners").then((res)=>res.json()).then((data)=>setWinners(Array.isArray(data) ? data : []));
    };
    const buildSlot = (data)=>{
        if (data.length === 0) {
            setSlotList([]);
            return;
        }
        const looped = [];
        for(let i = 0; i < LOOP_MULTIPLIER; i++){
            looped.push(...data);
        }
        setSlotList(looped);
        console.log("SlotList built with", looped.length, "items");
        console.log("Participants:", data.length);
    };
    /* ============ SPIN ============ */ const startSpin = ()=>{
        if (isSpinning || participants.length === 0 || !currentPrize) return;
        setIsSpinning(true);
        setWinnerSlotIndex(null);
        setShowPopup(false);
        if (spinAudioRef.current) {
            spinAudioRef.current.currentTime = 0;
            spinAudioRef.current.play().catch((e)=>console.log(e));
        }
        let winner;
        if (currentPrize.is_special && currentPrize.predefined_winner_id) {
            winner = participants.find((p)=>p.id === currentPrize.predefined_winner_id);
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
        const indexInSafeZone = safeZone.findIndex((p)=>p.id === winner.id);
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
        console.log("This means visible items will be indices:", targetScrollIndex, ",", targetScrollIndex + 1, ",", targetScrollIndex + 2);
        console.log("Winner at index", winnerIndexInSlotList, "should be at visible position", CENTER_INDEX);
        const startIndex = scrollIndex;
        const distance = targetScrollIndex - startIndex;
        console.log("Current scroll index:", startIndex);
        console.log("Distance to travel:", distance);
        console.log("=== SPIN CALCULATION END ===");
        const duration = 5000;
        startTimeRef.current = performance.now();
        const animate = (now)=>{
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
    /* ============ FINISH ============ */ const finishSpin = async (winner, winnerIndexInSlotList, targetScrollIndex)=>{
        setScrollIndex(targetScrollIndex);
        setWinnerSlotIndex(winnerIndexInSlotList);
        setIsSpinning(false);
        console.log("=== FINISH SPIN ===");
        console.log("Final scroll index set to:", targetScrollIndex);
        console.log("Winner slot index:", winnerIndexInSlotList);
        console.log("Visible items should be:", targetScrollIndex, ",", targetScrollIndex + 1, ",", targetScrollIndex + 2);
        console.log("Winner should be at visible position 1 (center)");
        console.log("Winner name:", slotList[winnerIndexInSlotList]?.name);
        if (spinAudioRef.current) {
            spinAudioRef.current.pause();
            spinAudioRef.current.currentTime = 0;
        }
        if (winAudioRef.current) {
            winAudioRef.current.currentTime = 0;
            winAudioRef.current.play().catch((e)=>console.log(e));
        }
        // Delay popup longer so green highlight is visible for 2.5 seconds
        setTimeout(()=>{
            setPopupWinner({
                name: winner.name,
                prize: currentPrize.name
            });
            setShowPopup(true);
            // Only update participants and prizes after popup shows
            setTimeout(()=>{
                setParticipants((prev)=>prev.filter((p)=>p.id !== winner.id));
                const nextPrizes = prizes.filter((p)=>p.id !== currentPrize.id);
                setPrizes(nextPrizes);
                if (nextPrizes.length > 0) {
                    setCurrentPrize(nextPrizes[0]);
                } else {
                    setCurrentPrize(null);
                }
                // Reset winner index so slot can be rebuilt on next spin
                setWinnerSlotIndex(null);
            }, 500); // Give time for popup animation
        }, 2500); // Changed from 500ms to 2500ms
        await fetch("/api/winners", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                participantId: winner.id,
                prizeId: currentPrize.id
            })
        });
        setWinners((prev)=>[
                ...prev,
                {
                    name: winner.name,
                    prize_name: currentPrize.name
                }
            ]);
    };
    /* ============ CLOSE POPUP ============ */ const closePopup = ()=>{
        setShowPopup(false);
        setPopupWinner(null);
    };
    /* ============ UI ============ */ const visibleStartIndex = Math.floor(scrollIndex);
    const visibleItems = [
        visibleStartIndex,
        visibleStartIndex + 1,
        visibleStartIndex + 2
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            padding: 40,
            fontFamily: "Arial, sans-serif",
            minHeight: "100vh",
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            boxSizing: "border-box"
        },
        className: "jsx-45b3e15ffe035479",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("audio", {
                ref: spinAudioRef,
                src: "/sounds/spin.mp3",
                className: "jsx-45b3e15ffe035479"
            }, void 0, false, {
                fileName: "[project]/app/page.jsx",
                lineNumber: 265,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("audio", {
                ref: winAudioRef,
                src: "/sounds/win.mp3",
                className: "jsx-45b3e15ffe035479"
            }, void 0, false, {
                fileName: "[project]/app/page.jsx",
                lineNumber: 266,
                columnNumber: 7
            }, this),
            showPopup && popupWinner && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    position: "fixed",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: "rgba(0, 0, 0, 0.85)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    zIndex: 1000,
                    animation: "fadeIn 0.3s ease-in",
                    padding: "20px"
                },
                onClick: closePopup,
                className: "jsx-45b3e15ffe035479",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        background: "white",
                        borderRadius: 30,
                        padding: "50px",
                        width: "650px",
                        height: "650px",
                        maxWidth: "90vw",
                        maxHeight: "90vh",
                        textAlign: "center",
                        boxShadow: "0 25px 60px rgba(0,0,0,0.5)",
                        animation: "scaleIn 0.5s ease-out",
                        position: "relative",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "center"
                    },
                    onClick: (e)=>e.stopPropagation(),
                    className: "jsx-45b3e15ffe035479",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: closePopup,
                            style: {
                                position: "absolute",
                                top: 20,
                                right: 20,
                                background: "rgba(0,0,0,0.1)",
                                border: "none",
                                fontSize: 36,
                                cursor: "pointer",
                                color: "#64748b",
                                transition: "all 0.3s",
                                width: 50,
                                height: 50,
                                borderRadius: "50%",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontWeight: "300",
                                padding: 0,
                                lineHeight: 1
                            },
                            onMouseOver: (e)=>{
                                e.target.style.background = "#ef4444";
                                e.target.style.color = "white";
                            },
                            onMouseOut: (e)=>{
                                e.target.style.background = "rgba(0,0,0,0.1)";
                                e.target.style.color = "#64748b";
                            },
                            className: "jsx-45b3e15ffe035479",
                            children: "×"
                        }, void 0, false, {
                            fileName: "[project]/app/page.jsx",
                            lineNumber: 308,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                fontSize: 80,
                                marginBottom: 20,
                                display: "flex",
                                justifyContent: "center",
                                gap: 20
                            },
                            className: "jsx-45b3e15ffe035479",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    style: {
                                        animation: "bounce 1s infinite"
                                    },
                                    className: "jsx-45b3e15ffe035479",
                                    children: "🎉"
                                }, void 0, false, {
                                    fileName: "[project]/app/page.jsx",
                                    lineNumber: 350,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    style: {
                                        animation: "bounce 1s infinite 0.2s"
                                    },
                                    className: "jsx-45b3e15ffe035479",
                                    children: "🎊"
                                }, void 0, false, {
                                    fileName: "[project]/app/page.jsx",
                                    lineNumber: 351,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    style: {
                                        animation: "bounce 1s infinite 0.4s"
                                    },
                                    className: "jsx-45b3e15ffe035479",
                                    children: "✨"
                                }, void 0, false, {
                                    fileName: "[project]/app/page.jsx",
                                    lineNumber: 352,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.jsx",
                            lineNumber: 343,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            style: {
                                fontSize: 52,
                                color: "#22c55e",
                                margin: "0 0 15px 0",
                                fontWeight: "bold",
                                textTransform: "uppercase",
                                letterSpacing: 5,
                                textShadow: "3px 3px 6px rgba(0,0,0,0.1)"
                            },
                            className: "jsx-45b3e15ffe035479",
                            children: "SELAMAT!"
                        }, void 0, false, {
                            fileName: "[project]/app/page.jsx",
                            lineNumber: 355,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            style: {
                                fontSize: 20,
                                color: "#64748b",
                                margin: "0 0 25px 0",
                                fontWeight: "500"
                            },
                            className: "jsx-45b3e15ffe035479",
                            children: "Pemenang undian hari ini"
                        }, void 0, false, {
                            fileName: "[project]/app/page.jsx",
                            lineNumber: 367,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                background: "linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)",
                                padding: "30px 40px",
                                borderRadius: 20,
                                margin: "0 0 25px 0",
                                border: "4px solid #fbbf24",
                                boxShadow: "0 8px 20px rgba(251, 191, 36, 0.3)",
                                width: "100%",
                                maxWidth: "500px"
                            },
                            className: "jsx-45b3e15ffe035479",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                style: {
                                    fontSize: 40,
                                    fontWeight: "bold",
                                    color: "#78350f",
                                    margin: 0,
                                    letterSpacing: 1,
                                    wordBreak: "break-word"
                                },
                                className: "jsx-45b3e15ffe035479",
                                children: popupWinner.name
                            }, void 0, false, {
                                fileName: "[project]/app/page.jsx",
                                lineNumber: 387,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/app/page.jsx",
                            lineNumber: 377,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            style: {
                                fontSize: 18,
                                color: "#64748b",
                                margin: "0 0 20px 0",
                                fontWeight: "500"
                            },
                            className: "jsx-45b3e15ffe035479",
                            children: "Memenangkan"
                        }, void 0, false, {
                            fileName: "[project]/app/page.jsx",
                            lineNumber: 399,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                background: "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)",
                                padding: "25px 35px",
                                borderRadius: 20,
                                margin: "0 0 30px 0",
                                boxShadow: "0 10px 25px rgba(34, 197, 94, 0.4)",
                                width: "100%",
                                maxWidth: "500px"
                            },
                            className: "jsx-45b3e15ffe035479",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                style: {
                                    fontSize: 32,
                                    fontWeight: "bold",
                                    color: "white",
                                    margin: 0,
                                    textShadow: "2px 2px 4px rgba(0,0,0,0.2)",
                                    letterSpacing: 1,
                                    wordBreak: "break-word"
                                },
                                className: "jsx-45b3e15ffe035479",
                                children: popupWinner.prize
                            }, void 0, false, {
                                fileName: "[project]/app/page.jsx",
                                lineNumber: 418,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/app/page.jsx",
                            lineNumber: 409,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: closePopup,
                            style: {
                                marginTop: 10,
                                padding: "18px 50px",
                                fontSize: 22,
                                fontWeight: "bold",
                                background: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
                                color: "white",
                                border: "none",
                                borderRadius: 50,
                                cursor: "pointer",
                                boxShadow: "0 8px 20px rgba(59, 130, 246, 0.4)",
                                transition: "all 0.3s",
                                textTransform: "uppercase",
                                letterSpacing: 2,
                                outline: "none"
                            },
                            onMouseOver: (e)=>{
                                e.target.style.transform = "scale(1.05)";
                                e.target.style.boxShadow = "0 12px 30px rgba(59, 130, 246, 0.6)";
                            },
                            onMouseOut: (e)=>{
                                e.target.style.transform = "scale(1)";
                                e.target.style.boxShadow = "0 8px 20px rgba(59, 130, 246, 0.4)";
                            },
                            className: "jsx-45b3e15ffe035479",
                            children: "Tutup"
                        }, void 0, false, {
                            fileName: "[project]/app/page.jsx",
                            lineNumber: 431,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/page.jsx",
                    lineNumber: 287,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/page.jsx",
                lineNumber: 270,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                id: "45b3e15ffe035479",
                children: "@keyframes fadeIn{0%{opacity:0}to{opacity:1}}@keyframes scaleIn{0%{opacity:0;transform:scale(.5)}to{opacity:1;transform:scale(1)}}@keyframes bounce{0%,to{transform:translateY(0)}50%{transform:translateY(-15px)}}"
            }, void 0, false, void 0, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    textAlign: "center",
                    marginBottom: 40
                },
                className: "jsx-45b3e15ffe035479",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            gap: 60,
                            marginBottom: 25,
                            flexWrap: "wrap"
                        },
                        className: "jsx-45b3e15ffe035479",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    background: "white",
                                    padding: "20px 40px",
                                    borderRadius: 15,
                                    boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
                                    minWidth: 180,
                                    height: 100,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center"
                                },
                                className: "jsx-45b3e15ffe035479",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                        src: "/logos/yamaha.png",
                                        alt: "Yamaha",
                                        style: {
                                            maxHeight: 60,
                                            maxWidth: 160,
                                            objectFit: "contain"
                                        },
                                        onError: (e)=>{
                                            e.target.style.display = "none";
                                            e.target.nextSibling.style.display = "block";
                                        },
                                        className: "jsx-45b3e15ffe035479"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.jsx",
                                        lineNumber: 509,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            fontSize: 32,
                                            fontWeight: "bold",
                                            color: "#0066CC",
                                            display: "none"
                                        },
                                        className: "jsx-45b3e15ffe035479",
                                        children: "YAMAHA"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.jsx",
                                        lineNumber: 518,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.jsx",
                                lineNumber: 498,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    background: "white",
                                    padding: "20px 40px",
                                    borderRadius: 15,
                                    boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
                                    minWidth: 180,
                                    height: 100,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center"
                                },
                                className: "jsx-45b3e15ffe035479",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                        src: "/logos/ltb.png",
                                        alt: "LTB",
                                        style: {
                                            maxHeight: 60,
                                            maxWidth: 160,
                                            objectFit: "contain"
                                        },
                                        onError: (e)=>{
                                            e.target.style.display = "none";
                                            e.target.nextSibling.style.display = "block";
                                        },
                                        className: "jsx-45b3e15ffe035479"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.jsx",
                                        lineNumber: 540,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            fontSize: 32,
                                            fontWeight: "bold",
                                            color: "#E31E24",
                                            display: "none"
                                        },
                                        className: "jsx-45b3e15ffe035479",
                                        children: "LTB"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.jsx",
                                        lineNumber: 549,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.jsx",
                                lineNumber: 529,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    background: "white",
                                    padding: "20px 40px",
                                    borderRadius: 15,
                                    boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
                                    minWidth: 180,
                                    height: 100,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center"
                                },
                                className: "jsx-45b3e15ffe035479",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                        src: "/logos/tri.png",
                                        alt: "Tri",
                                        style: {
                                            maxHeight: 60,
                                            maxWidth: 160,
                                            objectFit: "contain"
                                        },
                                        onError: (e)=>{
                                            e.target.style.display = "none";
                                            e.target.nextSibling.style.display = "block";
                                        },
                                        className: "jsx-45b3e15ffe035479"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.jsx",
                                        lineNumber: 571,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            fontSize: 32,
                                            fontWeight: "bold",
                                            color: "#E2231A",
                                            display: "none"
                                        },
                                        className: "jsx-45b3e15ffe035479",
                                        children: "TRI"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.jsx",
                                        lineNumber: 580,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.jsx",
                                lineNumber: 560,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.jsx",
                        lineNumber: 489,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        style: {
                            fontSize: 48,
                            color: "white",
                            margin: "20px 0 0 0",
                            textShadow: "3px 3px 6px rgba(0,0,0,0.4)",
                            fontWeight: "bold"
                        },
                        className: "jsx-45b3e15ffe035479",
                        children: "Yamaha Fazzio LTB With Tri 2026"
                    }, void 0, false, {
                        fileName: "[project]/app/page.jsx",
                        lineNumber: 591,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        style: {
                            color: "white",
                            fontSize: 22,
                            marginTop: 10,
                            textShadow: "2px 2px 4px rgba(0,0,0,0.3)",
                            fontWeight: "500"
                        },
                        className: "jsx-45b3e15ffe035479",
                        children: "Surabaya Series"
                    }, void 0, false, {
                        fileName: "[project]/app/page.jsx",
                        lineNumber: 600,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.jsx",
                lineNumber: 488,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    maxWidth: 1200,
                    margin: "0 auto"
                },
                className: "jsx-45b3e15ffe035479",
                children: [
                    currentPrize && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            textAlign: "center",
                            margin: "20px 0",
                            padding: 30,
                            background: "linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)",
                            color: "white",
                            borderRadius: 15,
                            fontSize: 32,
                            fontWeight: "bold",
                            boxShadow: "0 10px 30px rgba(0,0,0,0.3)"
                        },
                        className: "jsx-45b3e15ffe035479",
                        children: [
                            "Prize: ",
                            currentPrize.name
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.jsx",
                        lineNumber: 616,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: "flex",
                            justifyContent: "center",
                            marginTop: 40
                        },
                        className: "jsx-45b3e15ffe035479",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                height: ITEM_HEIGHT * VISIBLE_ITEMS,
                                width: 700,
                                overflow: "hidden",
                                border: "10px solid #fbbf24",
                                borderRadius: 25,
                                position: "relative",
                                marginBottom: 30,
                                background: "#1a1a1a",
                                boxShadow: "0 20px 50px rgba(0,0,0,0.4)"
                            },
                            className: "jsx-45b3e15ffe035479",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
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
                                    },
                                    className: "jsx-45b3e15ffe035479"
                                }, void 0, false, {
                                    fileName: "[project]/app/page.jsx",
                                    lineNumber: 649,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        position: "absolute",
                                        top: 0,
                                        left: 0,
                                        right: 0,
                                        height: ITEM_HEIGHT,
                                        background: "linear-gradient(to bottom, #1a1a1a, transparent)",
                                        pointerEvents: "none",
                                        zIndex: 5
                                    },
                                    className: "jsx-45b3e15ffe035479"
                                }, void 0, false, {
                                    fileName: "[project]/app/page.jsx",
                                    lineNumber: 665,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        position: "absolute",
                                        bottom: 0,
                                        left: 0,
                                        right: 0,
                                        height: ITEM_HEIGHT,
                                        background: "linear-gradient(to top, #1a1a1a, transparent)",
                                        pointerEvents: "none",
                                        zIndex: 5
                                    },
                                    className: "jsx-45b3e15ffe035479"
                                }, void 0, false, {
                                    fileName: "[project]/app/page.jsx",
                                    lineNumber: 677,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        transform: `translateY(-${scrollIndex * ITEM_HEIGHT}px)`,
                                        transition: "none"
                                    },
                                    className: "jsx-45b3e15ffe035479",
                                    children: slotList.map((p, i)=>{
                                        const isWinner = i === winnerSlotIndex;
                                        const isCenterSlot = i === visibleStartIndex + 1;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            style: {
                                                height: ITEM_HEIGHT,
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                background: isWinner ? "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)" : isCenterSlot && !isSpinning ? "rgba(251, 191, 36, 0.15)" : "#1a1a1a",
                                                fontWeight: isWinner ? "bold" : "600",
                                                fontSize: isWinner ? 42 : isCenterSlot ? 36 : 28,
                                                borderBottom: "2px solid rgba(251, 191, 36, 0.2)",
                                                color: isWinner ? "white" : isCenterSlot ? "#fbbf24" : "#94a3b8",
                                                textShadow: isWinner ? "0 0 20px rgba(255,255,255,0.8), 0 0 40px rgba(34, 197, 94, 0.8)" : isCenterSlot ? "0 0 15px rgba(251, 191, 36, 0.8)" : "none",
                                                transition: "all 0.3s ease",
                                                transform: isWinner ? "scale(1.05)" : isCenterSlot ? "scale(1.02)" : "scale(1)",
                                                letterSpacing: isWinner ? 2 : 1
                                            },
                                            className: "jsx-45b3e15ffe035479",
                                            children: [
                                                isWinner && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    style: {
                                                        marginRight: 15,
                                                        fontSize: 36
                                                    },
                                                    className: "jsx-45b3e15ffe035479",
                                                    children: "🏆"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/page.jsx",
                                                    lineNumber: 725,
                                                    columnNumber: 34
                                                }, this),
                                                p.name,
                                                isWinner && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    style: {
                                                        marginLeft: 15,
                                                        fontSize: 36
                                                    },
                                                    className: "jsx-45b3e15ffe035479",
                                                    children: "🏆"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/page.jsx",
                                                    lineNumber: 727,
                                                    columnNumber: 34
                                                }, this)
                                            ]
                                        }, i, true, {
                                            fileName: "[project]/app/page.jsx",
                                            lineNumber: 699,
                                            columnNumber: 19
                                        }, this);
                                    })
                                }, void 0, false, {
                                    fileName: "[project]/app/page.jsx",
                                    lineNumber: 688,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.jsx",
                            lineNumber: 635,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/page.jsx",
                        lineNumber: 634,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            textAlign: "center",
                            marginBottom: 40
                        },
                        className: "jsx-45b3e15ffe035479",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: startSpin,
                            disabled: isSpinning || participants.length === 0 || !currentPrize,
                            style: {
                                padding: "20px 60px",
                                fontSize: 28,
                                fontWeight: "bold",
                                cursor: isSpinning || participants.length === 0 || !currentPrize ? "not-allowed" : "pointer",
                                background: isSpinning || participants.length === 0 || !currentPrize ? "#94a3b8" : "linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)",
                                color: "white",
                                border: "none",
                                borderRadius: 50,
                                boxShadow: "0 8px 25px rgba(0,0,0,0.3)",
                                transition: "all 0.3s",
                                textTransform: "uppercase",
                                letterSpacing: 3,
                                outline: "none"
                            },
                            onMouseOver: (e)=>{
                                if (!isSpinning && participants.length > 0 && currentPrize) {
                                    e.target.style.transform = "scale(1.1)";
                                    e.target.style.boxShadow = "0 12px 35px rgba(0,0,0,0.4)";
                                }
                            },
                            onMouseOut: (e)=>{
                                e.target.style.transform = "scale(1)";
                                e.target.style.boxShadow = "0 8px 25px rgba(0,0,0,0.3)";
                            },
                            className: "jsx-45b3e15ffe035479",
                            children: isSpinning ? "SPINNING..." : "SPIN!"
                        }, void 0, false, {
                            fileName: "[project]/app/page.jsx",
                            lineNumber: 737,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/page.jsx",
                        lineNumber: 736,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: "grid",
                            gridTemplateColumns: "1fr 1fr",
                            gap: 30,
                            marginTop: 50
                        },
                        className: "jsx-45b3e15ffe035479",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    background: "white",
                                    padding: 30,
                                    borderRadius: 15,
                                    boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
                                },
                                className: "jsx-45b3e15ffe035479",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        style: {
                                            color: "#1e40af",
                                            marginTop: 0,
                                            fontSize: 28,
                                            borderBottom: "3px solid #fbbf24",
                                            paddingBottom: 10
                                        },
                                        className: "jsx-45b3e15ffe035479",
                                        children: "Daftar Pemenang"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.jsx",
                                        lineNumber: 788,
                                        columnNumber: 13
                                    }, this),
                                    winners.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        style: {
                                            color: "#64748b",
                                            fontSize: 16
                                        },
                                        className: "jsx-45b3e15ffe035479",
                                        children: "Belum ada pemenang"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.jsx",
                                        lineNumber: 793,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: "grid",
                                            gap: 12
                                        },
                                        className: "jsx-45b3e15ffe035479",
                                        children: winners.map((w, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    padding: 15,
                                                    background: "linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)",
                                                    borderLeft: "5px solid #f59e0b",
                                                    borderRadius: 8,
                                                    display: "flex",
                                                    justifyContent: "space-between",
                                                    alignItems: "center",
                                                    transition: "transform 0.2s",
                                                    cursor: "default"
                                                },
                                                onMouseOver: (e)=>{
                                                    e.currentTarget.style.transform = "translateX(5px)";
                                                },
                                                onMouseOut: (e)=>{
                                                    e.currentTarget.style.transform = "translateX(0)";
                                                },
                                                className: "jsx-45b3e15ffe035479",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        style: {
                                                            fontSize: 18,
                                                            fontWeight: "bold",
                                                            color: "#78350f"
                                                        },
                                                        className: "jsx-45b3e15ffe035479",
                                                        children: [
                                                            i + 1,
                                                            ". ",
                                                            w.name
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/page.jsx",
                                                        lineNumber: 818,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        style: {
                                                            fontSize: 14,
                                                            color: "#92400e",
                                                            background: "white",
                                                            padding: "5px 15px",
                                                            borderRadius: 20,
                                                            fontWeight: "bold"
                                                        },
                                                        className: "jsx-45b3e15ffe035479",
                                                        children: w.prize_name
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/page.jsx",
                                                        lineNumber: 821,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, i, true, {
                                                fileName: "[project]/app/page.jsx",
                                                lineNumber: 798,
                                                columnNumber: 17
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.jsx",
                                        lineNumber: 796,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.jsx",
                                lineNumber: 780,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    background: "white",
                                    padding: 30,
                                    borderRadius: 15,
                                    boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
                                },
                                className: "jsx-45b3e15ffe035479",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        style: {
                                            color: "#1e40af",
                                            marginTop: 0,
                                            fontSize: 28,
                                            borderBottom: "3px solid #fbbf24",
                                            paddingBottom: 10
                                        },
                                        className: "jsx-45b3e15ffe035479",
                                        children: "Hadiah Tersisa"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.jsx",
                                        lineNumber: 847,
                                        columnNumber: 13
                                    }, this),
                                    prizes.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        style: {
                                            color: "#64748b",
                                            fontSize: 16
                                        },
                                        className: "jsx-45b3e15ffe035479",
                                        children: "Semua hadiah sudah dibagikan!"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.jsx",
                                        lineNumber: 852,
                                        columnNumber: 15
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: "grid",
                                            gap: 12
                                        },
                                        className: "jsx-45b3e15ffe035479",
                                        children: prizes.map((prize, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    padding: 15,
                                                    background: index === 0 ? "linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)" : "#f1f5f9",
                                                    border: index === 0 ? "3px solid #3b82f6" : "2px solid #cbd5e1",
                                                    borderRadius: 10,
                                                    fontSize: 18,
                                                    fontWeight: index === 0 ? "bold" : "normal",
                                                    color: "#1e293b",
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: 10
                                                },
                                                className: "jsx-45b3e15ffe035479",
                                                children: [
                                                    index === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        style: {
                                                            fontSize: 24
                                                        },
                                                        className: "jsx-45b3e15ffe035479",
                                                        children: "👉"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/page.jsx",
                                                        lineNumber: 873,
                                                        columnNumber: 37
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "jsx-45b3e15ffe035479",
                                                        children: prize.name
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/page.jsx",
                                                        lineNumber: 874,
                                                        columnNumber: 21
                                                    }, this),
                                                    index === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        style: {
                                                            marginLeft: "auto",
                                                            fontSize: 12,
                                                            background: "#3b82f6",
                                                            color: "white",
                                                            padding: "3px 10px",
                                                            borderRadius: 10
                                                        },
                                                        className: "jsx-45b3e15ffe035479",
                                                        children: "NEXT"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/page.jsx",
                                                        lineNumber: 876,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, prize.id, true, {
                                                fileName: "[project]/app/page.jsx",
                                                lineNumber: 856,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.jsx",
                                        lineNumber: 854,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.jsx",
                                lineNumber: 839,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.jsx",
                        lineNumber: 777,
                        columnNumber: 9
                    }, this),
                    participants.length === 0 && prizes.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            marginTop: 50,
                            textAlign: "center",
                            padding: 50,
                            background: "white",
                            borderRadius: 20,
                            boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
                        },
                        className: "jsx-45b3e15ffe035479",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                style: {
                                    fontSize: 48,
                                    color: "#22c55e",
                                    margin: 0
                                },
                                className: "jsx-45b3e15ffe035479",
                                children: "CONGRATULATION!"
                            }, void 0, false, {
                                fileName: "[project]/app/page.jsx",
                                lineNumber: 906,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                style: {
                                    fontSize: 24,
                                    color: "#64748b",
                                    marginTop: 15
                                },
                                className: "jsx-45b3e15ffe035479",
                                children: "Semua hadiah sudah dibagikan kepada pemenang!"
                            }, void 0, false, {
                                fileName: "[project]/app/page.jsx",
                                lineNumber: 909,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.jsx",
                        lineNumber: 896,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            marginTop: 50,
                            textAlign: "center"
                        },
                        className: "jsx-45b3e15ffe035479",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "/admin",
                            style: {
                                color: "rgba(255,255,255,0.3)",
                                fontSize: 12,
                                textDecoration: "none",
                                transition: "color 0.3s"
                            },
                            onMouseOver: (e)=>{
                                e.target.style.color = "rgba(255,255,255,0.6)";
                            },
                            onMouseOut: (e)=>{
                                e.target.style.color = "rgba(255,255,255,0.3)";
                            },
                            children: "Admin Panel"
                        }, void 0, false, {
                            fileName: "[project]/app/page.jsx",
                            lineNumber: 917,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/page.jsx",
                        lineNumber: 916,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.jsx",
                lineNumber: 612,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/page.jsx",
        lineNumber: 258,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__7ec433f8._.js.map