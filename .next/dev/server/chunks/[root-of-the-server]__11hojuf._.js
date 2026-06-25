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
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/lib/utils.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Deterministic pseudo-random rotation from an id string (-4 to 4 degrees).
 * @param {string} id
 * @returns {number}
 */ __turbopack_context__.s([
    "captionFromPrompt",
    ()=>captionFromPrompt,
    "getRotationFromId",
    ()=>getRotationFromId
]);
function getRotationFromId(id) {
    let hash = 0;
    for(let i = 0; i < id.length; i++){
        hash = (hash << 5) - hash + id.charCodeAt(i);
        hash |= 0;
    }
    return Math.abs(hash) % 9 - 4;
}
function captionFromPrompt(prompt, wordCount = 4) {
    const words = prompt.trim().split(/\s+/).slice(0, wordCount);
    return words.join(" ");
}
}),
"[project]/app/api/line/route.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.js [app-route] (ecmascript)");
;
;
const LINE_ENTRIES = [
    {
        id: "line-001-misty-pier",
        type: "image",
        prompt: "misty pier at dawn, amber fog",
        thumbnailUrl: "https://picsum.photos/seed/darkroom-line-001/200/200"
    },
    {
        id: "line-002-red-darkroom",
        type: "image",
        prompt: "safelight glow on wet prints",
        thumbnailUrl: "https://picsum.photos/seed/darkroom-line-002/200/200"
    },
    {
        id: "line-003-film-reels",
        type: "video",
        prompt: "film reels spinning in warm light",
        thumbnailUrl: "https://picsum.photos/seed/darkroom-line-003/200/200"
    },
    {
        id: "line-004-forest-path",
        type: "image",
        prompt: "forest path, golden hour",
        thumbnailUrl: "https://picsum.photos/seed/darkroom-line-004/200/200"
    },
    {
        id: "line-005-coffee-still",
        type: "image",
        prompt: "coffee cup still life, shallow depth",
        thumbnailUrl: "https://picsum.photos/seed/darkroom-line-005/200/200"
    },
    {
        id: "line-006-city-rain",
        type: "image",
        prompt: "rain on city windows at night",
        thumbnailUrl: "https://picsum.photos/seed/darkroom-line-006/200/200"
    },
    {
        id: "line-007-coastal-cliffs",
        type: "video",
        prompt: "waves against coastal cliffs",
        thumbnailUrl: "https://picsum.photos/seed/darkroom-line-007/200/200"
    },
    {
        id: "line-008-vintage-camera",
        type: "image",
        prompt: "vintage camera on wooden desk",
        thumbnailUrl: "https://picsum.photos/seed/darkroom-line-008/200/200"
    }
];
async function GET() {
    try {
        const data = LINE_ENTRIES.map((entry)=>({
                ...entry,
                rotation: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getRotationFromId"])(entry.id)
            }));
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            data
        });
    } catch  {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: "Could not load the drying line."
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__11hojuf._.js.map