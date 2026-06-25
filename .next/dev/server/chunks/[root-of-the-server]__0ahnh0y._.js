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
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[project]/app/api/develop/route.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/crypto [external] (crypto, cjs)");
;
;
const MODELS = [
    "auto",
    "safelight-v1",
    "amber-process",
    "darkroom-xl"
];
const ASPECT_RATIOS = [
    "1:1",
    "4:3",
    "3:4",
    "16:9",
    "9:16"
];
const INTERPRETATIONS = [
    "subtle",
    "balanced",
    "wild"
];
const DIMENSIONS = {
    "1:1": [
        512,
        512
    ],
    "4:3": [
        640,
        480
    ],
    "3:4": [
        480,
        640
    ],
    "16:9": [
        640,
        360
    ],
    "9:16": [
        360,
        640
    ]
};
const AUTO_MODELS = [
    "safelight-v1",
    "amber-process",
    "darkroom-xl"
];
// Real video generation is out of scope — static placeholder only.
const PLACEHOLDER_VIDEO = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4";
function randomDelay() {
    return 1500 + Math.random() * 1500;
}
function buildImageUrl(seed, aspectRatio, interpretation) {
    const [w, h] = DIMENSIONS[aspectRatio] || DIMENSIONS["1:1"];
    const suffix = interpretation === "wild" ? "-wild" : interpretation === "subtle" ? "-subtle" : "";
    return `https://picsum.photos/seed/${seed}${suffix}/${w}/${h}`;
}
function resolveModel(model, prompt) {
    if (model !== "auto") return MODELS.includes(model) ? model : "safelight-v1";
    const hash = prompt.length + (prompt.charCodeAt(0) || 0);
    return AUTO_MODELS[hash % AUTO_MODELS.length];
}
async function POST(request) {
    try {
        const body = await request.json();
        const { prompt, negativePrompt = "", type = "image", count = 1, aspectRatio = "1:1", model = "auto", interpretation = "balanced", stylePreset = "", variationOf = null } = body;
        if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                error: "Prompt is required — load some film first."
            }, {
                status: 400
            });
        }
        if (type !== "image" && type !== "video") {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                error: "Type must be 'image' or 'video'."
            }, {
                status: 400
            });
        }
        const safeCount = Math.min(Math.max(Number(count) || 1, 1), 4);
        const safeRatio = ASPECT_RATIOS.includes(aspectRatio) ? aspectRatio : "1:1";
        const safeInterpretation = INTERPRETATIONS.includes(interpretation) ? interpretation : "balanced";
        const resolvedModel = resolveModel(model, prompt.trim());
        const hasRefs = Number(body.referenceCount) > 0;
        await new Promise((resolve)=>setTimeout(resolve, randomDelay()));
        const data = Array.from({
            length: safeCount
        }, (_, i)=>{
            const id = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["randomUUID"])();
            const variationSeed = variationOf ? `-var-${variationOf.slice(0, 8)}` : "";
            const seed = `${encodeURIComponent(prompt.slice(0, 40))}-${id}${variationSeed}-i${i}`;
            if (type === "video") {
                const thumb = buildImageUrl(`${seed}-thumb`, safeRatio, safeInterpretation);
                return {
                    id,
                    type: "video",
                    url: PLACEHOLDER_VIDEO,
                    thumbnailUrl: thumb,
                    prompt: prompt.trim(),
                    negativePrompt: negativePrompt.trim(),
                    model: resolvedModel,
                    aspectRatio: safeRatio,
                    interpretation: safeInterpretation,
                    stylePreset,
                    hasReferences: hasRefs,
                    createdAt: new Date().toISOString()
                };
            }
            const url = buildImageUrl(seed, safeRatio, safeInterpretation);
            return {
                id,
                type: "image",
                url,
                thumbnailUrl: url,
                prompt: prompt.trim(),
                negativePrompt: negativePrompt.trim(),
                model: resolvedModel,
                aspectRatio: safeRatio,
                interpretation: safeInterpretation,
                stylePreset,
                hasReferences: hasRefs,
                createdAt: new Date().toISOString()
            };
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            data
        });
    } catch  {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: "The developer tray overflowed. Please try again."
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0ahnh0y._.js.map