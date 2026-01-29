module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/events [external] (events, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("events", () => require("events"));

module.exports = mod;
}),
"[externals]/process [external] (process, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("process", () => require("process"));

module.exports = mod;
}),
"[externals]/net [external] (net, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("net", () => require("net"));

module.exports = mod;
}),
"[externals]/tls [external] (tls, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("tls", () => require("tls"));

module.exports = mod;
}),
"[externals]/timers [external] (timers, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("timers", () => require("timers"));

module.exports = mod;
}),
"[externals]/stream [external] (stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),
"[externals]/buffer [external] (buffer, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("buffer", () => require("buffer"));

module.exports = mod;
}),
"[externals]/string_decoder [external] (string_decoder, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("string_decoder", () => require("string_decoder"));

module.exports = mod;
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/zlib [external] (zlib, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
}),
"[externals]/util [external] (util, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("util", () => require("util"));

module.exports = mod;
}),
"[externals]/url [external] (url, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("url", () => require("url"));

module.exports = mod;
}),
"[project]/lib/db.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "db",
    ()=>db
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$mysql2$2f$promise$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/mysql2/promise.js [app-route] (ecmascript)");
;
const db = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$mysql2$2f$promise$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10
});
}),
"[project]/app/api/winners/route.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DELETE",
    ()=>DELETE,
    "GET",
    ()=>GET,
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/db.js [app-route] (ecmascript)");
;
async function GET() {
    try {
        // Ambil semua winners - gunakan data dari kolom yang tersimpan
        const [rows] = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].query(`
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
        return Response.json([], {
            status: 200
        });
    }
}
async function POST(req) {
    try {
        const { participantId, prizeId } = await req.json();
        if (!participantId || !prizeId) {
            return Response.json({
                error: "participantId and prizeId required"
            }, {
                status: 400
            });
        }
        // Ambil data participant
        const [participantRows] = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].query("SELECT name, nomor, asal_sekolah FROM participants WHERE id = ?", [
            participantId
        ]);
        if (participantRows.length === 0) {
            return Response.json({
                error: "Participant not found"
            }, {
                status: 404
            });
        }
        const participant = participantRows[0];
        // Ambil data prize
        const [prizeRows] = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].query("SELECT name, is_special FROM prizes WHERE id = ?", [
            prizeId
        ]);
        if (prizeRows.length === 0) {
            return Response.json({
                error: "Prize not found"
            }, {
                status: 404
            });
        }
        const prize = prizeRows[0];
        // Start transaction
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].query("START TRANSACTION");
        try {
            // SOLUSI SEDERHANA: Simpan winner dengan participant_id dan prize_id = NULL
            // Simpan semua data di kolom terpisah
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].query(`INSERT INTO winners 
         (participant_id, participant_name, participant_nomor, participant_asal_sekolah, 
          prize_id, prize_name, prize_is_special, won_at) 
         VALUES (NULL, ?, ?, ?, NULL, ?, ?, NOW())`, [
                participant.name,
                participant.nomor,
                participant.asal_sekolah,
                prize.name,
                prize.is_special
            ]);
            // Sekarang baru hapus participant dan prize
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].query("DELETE FROM participants WHERE id = ?", [
                participantId
            ]);
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].query("DELETE FROM prizes WHERE id = ?", [
                prizeId
            ]);
            // Commit
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].query("COMMIT");
            return Response.json({
                success: true
            });
        } catch (error) {
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].query("ROLLBACK");
            console.error("Transaction error:", error);
            throw error;
        }
    } catch (error) {
        console.error("POST winners error:", error);
        return Response.json({
            error: "database error: " + error.message
        }, {
            status: 500
        });
    }
}
async function DELETE(req) {
    try {
        const { winnerId } = await req.json();
        if (!winnerId) {
            return Response.json({
                error: "winnerId required"
            }, {
                status: 400
            });
        }
        // Ambil data winner lengkap
        const [winnerRows] = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].query(`SELECT 
        participant_name, participant_nomor, participant_asal_sekolah,
        prize_name, prize_is_special
       FROM winners 
       WHERE id = ?`, [
            winnerId
        ]);
        if (winnerRows.length === 0) {
            return Response.json({
                error: "Winner not found"
            }, {
                status: 404
            });
        }
        const winner = winnerRows[0];
        // Validasi data lengkap
        if (!winner.participant_name || !winner.prize_name) {
            return Response.json({
                error: "Winner data incomplete - cannot restore"
            }, {
                status: 400
            });
        }
        // Start transaction
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].query("START TRANSACTION");
        try {
            // 1. Kembalikan participant ke tabel participants
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].query("INSERT INTO participants (name, nomor, asal_sekolah) VALUES (?, ?, ?)", [
                winner.participant_name,
                winner.participant_nomor,
                winner.participant_asal_sekolah
            ]);
            // 2. Kembalikan prize ke tabel prizes
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].query("INSERT INTO prizes (name, is_special) VALUES (?, ?)", [
                winner.prize_name,
                winner.prize_is_special || 0
            ]);
            // 3. Hapus winner
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].query("DELETE FROM winners WHERE id = ?", [
                winnerId
            ]);
            // Commit
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].query("COMMIT");
            return Response.json({
                success: true,
                message: "Winner deleted, participant and prize restored"
            });
        } catch (error) {
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["db"].query("ROLLBACK");
            console.error("Delete transaction error:", error);
            throw error;
        }
    } catch (error) {
        console.error("DELETE winners error:", error);
        return Response.json({
            error: error.message || "Failed to delete winner"
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__b0594a95._.js.map