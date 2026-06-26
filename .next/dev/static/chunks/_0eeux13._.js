(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/lib/theme.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "THEME_STORAGE_KEY",
    ()=>THEME_STORAGE_KEY,
    "applyTheme",
    ()=>applyTheme,
    "getStoredTheme",
    ()=>getStoredTheme,
    "getSystemTheme",
    ()=>getSystemTheme
]);
const THEME_STORAGE_KEY = "darkroom-theme";
function getSystemTheme() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
function getStoredTheme() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === "dark" || stored === "light") return stored;
    return getSystemTheme();
}
function applyTheme(theme) {
    if (typeof document === "undefined") return;
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.classList.toggle("light", theme === "light");
    document.documentElement.setAttribute("data-theme", theme);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/theme/ThemeProvider.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ThemeProvider",
    ()=>ThemeProvider,
    "useTheme",
    ()=>useTheme
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/theme.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
const ThemeContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])({
    theme: "dark",
    toggleTheme: ()=>{},
    isLightsOn: false
});
function ThemeProvider({ children }) {
    _s();
    const [theme, setTheme] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("dark");
    const [mounted, setMounted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ThemeProvider.useEffect": ()=>{
            const initial = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getStoredTheme"])();
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["applyTheme"])(initial);
            const frame = requestAnimationFrame({
                "ThemeProvider.useEffect.frame": ()=>{
                    setTheme(initial);
                    setMounted(true);
                }
            }["ThemeProvider.useEffect.frame"]);
            const media = window.matchMedia("(prefers-color-scheme: dark)");
            const handleChange = {
                "ThemeProvider.useEffect.handleChange": ()=>{
                    const stored = localStorage.getItem(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["THEME_STORAGE_KEY"]);
                    if (!stored) {
                        const next = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getSystemTheme"])();
                        setTheme(next);
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["applyTheme"])(next);
                    }
                }
            }["ThemeProvider.useEffect.handleChange"];
            media.addEventListener("change", handleChange);
            return ({
                "ThemeProvider.useEffect": ()=>{
                    cancelAnimationFrame(frame);
                    media.removeEventListener("change", handleChange);
                }
            })["ThemeProvider.useEffect"];
        }
    }["ThemeProvider.useEffect"], []);
    const toggleTheme = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ThemeProvider.useCallback[toggleTheme]": ()=>{
            setTheme({
                "ThemeProvider.useCallback[toggleTheme]": (prev)=>{
                    const next = prev === "dark" ? "light" : "dark";
                    localStorage.setItem(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["THEME_STORAGE_KEY"], next);
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$theme$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["applyTheme"])(next);
                    return next;
                }
            }["ThemeProvider.useCallback[toggleTheme]"]);
        }
    }["ThemeProvider.useCallback[toggleTheme]"], []);
    if (!mounted) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "min-h-screen bg-base",
            "aria-hidden": "true"
        }, void 0, false, {
            fileName: "[project]/components/theme/ThemeProvider.jsx",
            lineNumber: 58,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ThemeContext.Provider, {
        value: {
            theme,
            toggleTheme,
            isLightsOn: theme === "light"
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/components/theme/ThemeProvider.jsx",
        lineNumber: 63,
        columnNumber: 5
    }, this);
}
_s(ThemeProvider, "fO7EpNFAMuXrlu7XmuxyiRC2eto=");
_c = ThemeProvider;
function useTheme() {
    _s1();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(ThemeContext);
}
_s1(useTheme, "gDsCjeeItUuvgOWf1v4qoK9RF6k=");
var _c;
__turbopack_context__.k.register(_c, "ThemeProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_0eeux13._.js.map