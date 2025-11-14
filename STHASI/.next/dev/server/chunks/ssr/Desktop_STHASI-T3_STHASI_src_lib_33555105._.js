module.exports = [
"[project]/Desktop/STHASI-T3/STHASI/src/lib/utils.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cn",
    ()=>cn
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/clsx/dist/clsx.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-ssr] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
}),
"[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CardRenderer",
    ()=>CardRenderer,
    "ChartRenderer",
    ()=>ChartRenderer,
    "FormRenderer",
    ()=>FormRenderer,
    "ListRenderer",
    ()=>ListRenderer,
    "MetricRenderer",
    ()=>MetricRenderer,
    "ReportRenderer",
    ()=>ReportRenderer,
    "SlidesRenderer",
    ()=>SlidesRenderer,
    "StatsGridRenderer",
    ()=>StatsGridRenderer,
    "TableRenderer",
    ()=>TableRenderer,
    "TimelineRenderer",
    ()=>TimelineRenderer,
    "UI_COMPONENTS_REGISTRY",
    ()=>UI_COMPONENTS_REGISTRY
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
/**
 * UI Components Registry
 * Renderers for all AI-generated interactive UI components
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$LineChart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/recharts/es6/chart/LineChart.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Line$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/recharts/es6/cartesian/Line.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$BarChart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/recharts/es6/chart/BarChart.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Bar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/recharts/es6/cartesian/Bar.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$AreaChart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/recharts/es6/chart/AreaChart.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Area$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/recharts/es6/cartesian/Area.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$PieChart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/recharts/es6/chart/PieChart.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$polar$2f$Pie$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/recharts/es6/polar/Pie.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Cell$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/recharts/es6/component/Cell.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$RadarChart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/recharts/es6/chart/RadarChart.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$polar$2f$Radar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/recharts/es6/polar/Radar.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$polar$2f$PolarGrid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/recharts/es6/polar/PolarGrid.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$polar$2f$PolarAngleAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/recharts/es6/polar/PolarAngleAxis.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$polar$2f$PolarRadiusAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/recharts/es6/polar/PolarRadiusAxis.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$XAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/recharts/es6/cartesian/XAxis.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/recharts/es6/cartesian/YAxis.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$CartesianGrid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/recharts/es6/cartesian/CartesianGrid.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/recharts/es6/component/Tooltip.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Legend$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/recharts/es6/component/Legend.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/recharts/es6/component/ResponsiveContainer.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/components/ui/card.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/components/ui/button.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/components/ui/input.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$label$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/components/ui/label.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$textarea$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/components/ui/textarea.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/components/ui/select.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$checkbox$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/components/ui/checkbox.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/components/ui/badge.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$progress$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/components/ui/progress.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$slider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/components/ui/slider.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$switch$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/components/ui/switch.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$separator$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/components/ui/separator.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/components/ui/table.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$scroll$2d$area$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/src/components/ui/scroll-area.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/lucide-react/dist/esm/icons/trending-up.js [app-ssr] (ecmascript) <export default as TrendingUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingDown$3e$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/lucide-react/dist/esm/icons/trending-down.js [app-ssr] (ecmascript) <export default as TrendingDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/lucide-react/dist/esm/icons/minus.js [app-ssr] (ecmascript) <export default as Minus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/lucide-react/dist/esm/icons/chevron-left.js [app-ssr] (ecmascript) <export default as ChevronLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/lucide-react/dist/esm/icons/chevron-right.js [app-ssr] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/lucide-react/dist/esm/icons/download.js [app-ssr] (ecmascript) <export default as Download>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/lucide-react/dist/esm/icons/search.js [app-ssr] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Circle$3e$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/lucide-react/dist/esm/icons/circle.js [app-ssr] (ecmascript) <export default as Circle>");
"use client";
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
function ChartRenderer({ component }) {
    const data = component.data;
    const COLORS = [
        "#3b82f6",
        "#8b5cf6",
        "#ec4899",
        "#f59e0b",
        "#10b981",
        "#6366f1",
        "#ef4444",
        "#14b8a6"
    ];
    const renderChart = ()=>{
        const commonProps = {
            data: data.data,
            margin: {
                top: 5,
                right: 30,
                left: 20,
                bottom: 5
            }
        };
        switch(data.type){
            case "line":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$LineChart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LineChart"], {
                    ...commonProps,
                    children: [
                        data.showGrid && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$CartesianGrid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CartesianGrid"], {
                            strokeDasharray: "3 3",
                            className: "stroke-muted"
                        }, void 0, false, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 97,
                            columnNumber: 31
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$XAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["XAxis"], {
                            dataKey: data.xAxisKey || "name",
                            className: "text-xs"
                        }, void 0, false, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 98,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["YAxis"], {
                            className: "text-xs"
                        }, void 0, false, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 99,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Tooltip"], {
                            contentStyle: {
                                backgroundColor: "hsl(var(--card))",
                                border: "1px solid hsl(var(--border))"
                            }
                        }, void 0, false, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 100,
                            columnNumber: 13
                        }, this),
                        data.showLegend && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Legend$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Legend"], {}, void 0, false, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 101,
                            columnNumber: 33
                        }, this),
                        (data.yAxisKeys || Object.keys(data.data[0] || {}).filter((k)=>k !== (data.xAxisKey || "name"))).map((key, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Line$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Line"], {
                                type: "monotone",
                                dataKey: key,
                                stroke: data.colors?.[index] || COLORS[index % COLORS.length],
                                strokeWidth: 2,
                                dot: {
                                    r: 4
                                },
                                activeDot: {
                                    r: 6
                                }
                            }, key, false, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                lineNumber: 104,
                                columnNumber: 17
                            }, this))
                    ]
                }, void 0, true, {
                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                    lineNumber: 96,
                    columnNumber: 11
                }, this);
            case "bar":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$BarChart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BarChart"], {
                    ...commonProps,
                    children: [
                        data.showGrid && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$CartesianGrid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CartesianGrid"], {
                            strokeDasharray: "3 3",
                            className: "stroke-muted"
                        }, void 0, false, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 121,
                            columnNumber: 31
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$XAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["XAxis"], {
                            dataKey: data.xAxisKey || "name",
                            className: "text-xs"
                        }, void 0, false, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 122,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["YAxis"], {
                            className: "text-xs"
                        }, void 0, false, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 123,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Tooltip"], {
                            contentStyle: {
                                backgroundColor: "hsl(var(--card))",
                                border: "1px solid hsl(var(--border))"
                            }
                        }, void 0, false, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 124,
                            columnNumber: 13
                        }, this),
                        data.showLegend && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Legend$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Legend"], {}, void 0, false, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 125,
                            columnNumber: 33
                        }, this),
                        (data.yAxisKeys || Object.keys(data.data[0] || {}).filter((k)=>k !== (data.xAxisKey || "name"))).map((key, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Bar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Bar"], {
                                dataKey: key,
                                fill: data.colors?.[index] || COLORS[index % COLORS.length],
                                radius: [
                                    4,
                                    4,
                                    0,
                                    0
                                ]
                            }, key, false, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                lineNumber: 128,
                                columnNumber: 17
                            }, this))
                    ]
                }, void 0, true, {
                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                    lineNumber: 120,
                    columnNumber: 11
                }, this);
            case "area":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$AreaChart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AreaChart"], {
                    ...commonProps,
                    children: [
                        data.showGrid && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$CartesianGrid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CartesianGrid"], {
                            strokeDasharray: "3 3",
                            className: "stroke-muted"
                        }, void 0, false, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 137,
                            columnNumber: 31
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$XAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["XAxis"], {
                            dataKey: data.xAxisKey || "name",
                            className: "text-xs"
                        }, void 0, false, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 138,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["YAxis"], {
                            className: "text-xs"
                        }, void 0, false, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 139,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Tooltip"], {
                            contentStyle: {
                                backgroundColor: "hsl(var(--card))",
                                border: "1px solid hsl(var(--border))"
                            }
                        }, void 0, false, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 140,
                            columnNumber: 13
                        }, this),
                        data.showLegend && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Legend$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Legend"], {}, void 0, false, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 141,
                            columnNumber: 33
                        }, this),
                        (data.yAxisKeys || Object.keys(data.data[0] || {}).filter((k)=>k !== (data.xAxisKey || "name"))).map((key, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Area$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Area"], {
                                type: "monotone",
                                dataKey: key,
                                stroke: data.colors?.[index] || COLORS[index % COLORS.length],
                                fill: data.colors?.[index] || COLORS[index % COLORS.length],
                                fillOpacity: 0.6
                            }, key, false, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                lineNumber: 144,
                                columnNumber: 17
                            }, this))
                    ]
                }, void 0, true, {
                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                    lineNumber: 136,
                    columnNumber: 11
                }, this);
            case "pie":
            case "donut":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$PieChart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PieChart"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$polar$2f$Pie$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Pie"], {
                            data: data.data,
                            dataKey: "value",
                            nameKey: "name",
                            cx: "50%",
                            cy: "50%",
                            outerRadius: data.type === "donut" ? 100 : 120,
                            innerRadius: data.type === "donut" ? 60 : 0,
                            label: true,
                            children: data.data.map((entry, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Cell$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Cell"], {
                                    fill: data.colors?.[index] || COLORS[index % COLORS.length]
                                }, `cell-${index}`, false, {
                                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                    lineNumber: 172,
                                    columnNumber: 17
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 161,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Tooltip"], {
                            contentStyle: {
                                backgroundColor: "hsl(var(--card))",
                                border: "1px solid hsl(var(--border))"
                            }
                        }, void 0, false, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 175,
                            columnNumber: 13
                        }, this),
                        data.showLegend && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Legend$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Legend"], {}, void 0, false, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 176,
                            columnNumber: 33
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                    lineNumber: 160,
                    columnNumber: 11
                }, this);
            case "radar":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$RadarChart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["RadarChart"], {
                    ...commonProps,
                    cx: "50%",
                    cy: "50%",
                    outerRadius: "80%",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$polar$2f$PolarGrid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PolarGrid"], {}, void 0, false, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 183,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$polar$2f$PolarAngleAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PolarAngleAxis"], {
                            dataKey: data.xAxisKey || "name"
                        }, void 0, false, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 184,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$polar$2f$PolarRadiusAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PolarRadiusAxis"], {}, void 0, false, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 185,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Tooltip"], {
                            contentStyle: {
                                backgroundColor: "hsl(var(--card))",
                                border: "1px solid hsl(var(--border))"
                            }
                        }, void 0, false, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 186,
                            columnNumber: 13
                        }, this),
                        (data.yAxisKeys || Object.keys(data.data[0] || {}).filter((k)=>k !== (data.xAxisKey || "name"))).map((key, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$polar$2f$Radar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Radar"], {
                                name: key,
                                dataKey: key,
                                stroke: data.colors?.[index] || COLORS[index % COLORS.length],
                                fill: data.colors?.[index] || COLORS[index % COLORS.length],
                                fillOpacity: 0.6
                            }, key, false, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                lineNumber: 189,
                                columnNumber: 17
                            }, this))
                    ]
                }, void 0, true, {
                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                    lineNumber: 182,
                    columnNumber: 11
                }, this);
            default:
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-muted-foreground",
                    children: [
                        "Unsupported chart type: ",
                        data.type
                    ]
                }, void 0, true, {
                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                    lineNumber: 203,
                    columnNumber: 16
                }, this);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
        className: "w-full",
        children: [
            (data.title || data.description) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardHeader"], {
                children: [
                    data.title && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardTitle"], {
                        children: data.title
                    }, void 0, false, {
                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                        lineNumber: 211,
                        columnNumber: 26
                    }, this),
                    data.description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardDescription"], {
                        children: data.description
                    }, void 0, false, {
                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                        lineNumber: 212,
                        columnNumber: 32
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                lineNumber: 210,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardContent"], {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ResponsiveContainer"], {
                    width: "100%",
                    height: data.height || 300,
                    children: renderChart()
                }, void 0, false, {
                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                    lineNumber: 216,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                lineNumber: 215,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
        lineNumber: 208,
        columnNumber: 5
    }, this);
}
function FormRenderer({ component }) {
    const data = component.data;
    const [formValues, setFormValues] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({});
    const [isSubmitting, setIsSubmitting] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const handleSubmit = async (e)=>{
        e.preventDefault();
        setIsSubmitting(true);
        // TODO: Trigger action handler
        console.log("Form submitted:", formValues);
        setTimeout(()=>setIsSubmitting(false), 1000);
    };
    const renderField = (field)=>{
        const value = formValues[field.id] || field.defaultValue || "";
        switch(field.type){
            case "textarea":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$textarea$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Textarea"], {
                    id: field.id,
                    name: field.name,
                    placeholder: field.placeholder,
                    value: value,
                    onChange: (e)=>setFormValues({
                            ...formValues,
                            [field.id]: e.target.value
                        }),
                    required: field.required
                }, void 0, false, {
                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                    lineNumber: 247,
                    columnNumber: 11
                }, this);
            case "select":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Select"], {
                    value: value,
                    onValueChange: (val)=>setFormValues({
                            ...formValues,
                            [field.id]: val
                        }),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectTrigger"], {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectValue"], {
                                placeholder: field.placeholder
                            }, void 0, false, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                lineNumber: 261,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 260,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectContent"], {
                            children: field.options?.map((opt)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SelectItem"], {
                                    value: opt.value,
                                    children: opt.label
                                }, opt.value, false, {
                                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                    lineNumber: 265,
                                    columnNumber: 17
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 263,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                    lineNumber: 259,
                    columnNumber: 11
                }, this);
            case "checkbox":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center space-x-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$checkbox$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Checkbox"], {
                            id: field.id,
                            checked: value,
                            onCheckedChange: (checked)=>setFormValues({
                                    ...formValues,
                                    [field.id]: checked
                                })
                        }, void 0, false, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 276,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            htmlFor: field.id,
                            className: "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
                            children: field.label
                        }, void 0, false, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 281,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                    lineNumber: 275,
                    columnNumber: 11
                }, this);
            case "switch":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center justify-between",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$label$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Label"], {
                            htmlFor: field.id,
                            children: field.label
                        }, void 0, false, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 290,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$switch$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Switch"], {
                            id: field.id,
                            checked: value,
                            onCheckedChange: (checked)=>setFormValues({
                                    ...formValues,
                                    [field.id]: checked
                                })
                        }, void 0, false, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 291,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                    lineNumber: 289,
                    columnNumber: 11
                }, this);
            case "slider":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex justify-between",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$label$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Label"], {
                                    htmlFor: field.id,
                                    children: field.label
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                    lineNumber: 299,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-sm text-muted-foreground",
                                    children: value
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                    lineNumber: 300,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 298,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$slider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Slider"], {
                            id: field.id,
                            min: field.validation?.min || 0,
                            max: field.validation?.max || 100,
                            step: 1,
                            value: [
                                value
                            ],
                            onValueChange: (vals)=>setFormValues({
                                    ...formValues,
                                    [field.id]: vals[0]
                                })
                        }, void 0, false, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 302,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                    lineNumber: 297,
                    columnNumber: 11
                }, this);
            default:
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                    id: field.id,
                    name: field.name,
                    type: field.type,
                    placeholder: field.placeholder,
                    value: value,
                    onChange: (e)=>setFormValues({
                            ...formValues,
                            [field.id]: e.target.value
                        }),
                    required: field.required,
                    min: field.validation?.min,
                    max: field.validation?.max,
                    minLength: field.validation?.minLength,
                    maxLength: field.validation?.maxLength,
                    pattern: field.validation?.pattern
                }, void 0, false, {
                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                    lineNumber: 315,
                    columnNumber: 11
                }, this);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
        className: "w-full",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardHeader"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardTitle"], {
                        children: data.title
                    }, void 0, false, {
                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                        lineNumber: 336,
                        columnNumber: 9
                    }, this),
                    data.description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardDescription"], {
                        children: data.description
                    }, void 0, false, {
                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                        lineNumber: 337,
                        columnNumber: 30
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                lineNumber: 335,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardContent"], {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                    onSubmit: handleSubmit,
                    className: "space-y-4",
                    children: [
                        data.fields.map((field)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-2",
                                children: [
                                    field.type !== "checkbox" && field.type !== "switch" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$label$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Label"], {
                                        htmlFor: field.id,
                                        children: [
                                            field.label,
                                            field.required && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-destructive ml-1",
                                                children: "*"
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                                lineNumber: 343,
                                                columnNumber: 130
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                        lineNumber: 343,
                                        columnNumber: 72
                                    }, this),
                                    renderField(field),
                                    field.helperText && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs text-muted-foreground",
                                        children: field.helperText
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                        lineNumber: 345,
                                        columnNumber: 36
                                    }, this)
                                ]
                            }, field.id, true, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                lineNumber: 342,
                                columnNumber: 13
                            }, this)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-2 pt-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                    type: "submit",
                                    disabled: isSubmitting,
                                    children: isSubmitting ? "Submitting..." : data.submitLabel || "Submit"
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                    lineNumber: 349,
                                    columnNumber: 13
                                }, this),
                                data.cancelLabel && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                    type: "button",
                                    variant: "outline",
                                    children: data.cancelLabel
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                    lineNumber: 353,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 348,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                    lineNumber: 340,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                lineNumber: 339,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
        lineNumber: 334,
        columnNumber: 5
    }, this);
}
function TableRenderer({ component }) {
    const data = component.data;
    const [searchQuery, setSearchQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [sortColumn, setSortColumn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [sortDirection, setSortDirection] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("asc");
    const filteredRows = data.searchable ? data.rows.filter((row)=>Object.values(row).some((val)=>String(val).toLowerCase().includes(searchQuery.toLowerCase()))) : data.rows;
    const sortedRows = sortColumn ? [
        ...filteredRows
    ].sort((a, b)=>{
        const aVal = a[sortColumn];
        const bVal = b[sortColumn];
        const comparison = aVal > bVal ? 1 : aVal < bVal ? -1 : 0;
        return sortDirection === "asc" ? comparison : -comparison;
    }) : filteredRows;
    const handleSort = (columnKey)=>{
        if (sortColumn === columnKey) {
            setSortDirection(sortDirection === "asc" ? "desc" : "asc");
        } else {
            setSortColumn(columnKey);
            setSortDirection("asc");
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
        className: "w-full",
        children: [
            (data.title || data.description || data.searchable) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardHeader"], {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center justify-between",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                data.title && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardTitle"], {
                                    children: data.title
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                    lineNumber: 402,
                                    columnNumber: 30
                                }, this),
                                data.description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardDescription"], {
                                    children: data.description
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                    lineNumber: 403,
                                    columnNumber: 36
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 401,
                            columnNumber: 13
                        }, this),
                        data.searchable && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative w-64",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                    className: "absolute left-2 top-2.5 h-4 w-4 text-muted-foreground"
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                    lineNumber: 407,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                    placeholder: "Search...",
                                    value: searchQuery,
                                    onChange: (e)=>setSearchQuery(e.target.value),
                                    className: "pl-8"
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                    lineNumber: 408,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 406,
                            columnNumber: 15
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                    lineNumber: 400,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                lineNumber: 399,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardContent"], {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "rounded-md border",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Table"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableHeader"], {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableRow"], {
                                    children: data.columns.map((col)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableHead"], {
                                            className: col.sortable ? "cursor-pointer select-none" : "",
                                            style: {
                                                width: col.width,
                                                textAlign: col.align || "left"
                                            },
                                            onClick: ()=>col.sortable && handleSort(col.key),
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2",
                                                children: [
                                                    col.header,
                                                    col.sortable && sortColumn === col.key && (sortDirection === "asc" ? "↑" : "↓")
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                                lineNumber: 431,
                                                columnNumber: 21
                                            }, this)
                                        }, col.key, false, {
                                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                            lineNumber: 425,
                                            columnNumber: 19
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                    lineNumber: 423,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                lineNumber: 422,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableBody"], {
                                children: sortedRows.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableRow"], {
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableCell"], {
                                        colSpan: data.columns.length,
                                        className: "text-center text-muted-foreground",
                                        children: "No results found"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                        lineNumber: 442,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                    lineNumber: 441,
                                    columnNumber: 17
                                }, this) : sortedRows.map((row, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableRow"], {
                                        children: data.columns.map((col)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TableCell"], {
                                                style: {
                                                    textAlign: col.align || "left"
                                                },
                                                children: col.render === "badge" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Badge"], {
                                                    variant: row[col.key]?.variant || "default",
                                                    children: row[col.key]?.label || row[col.key]
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                                    lineNumber: 452,
                                                    columnNumber: 27
                                                }, this) : col.render === "progress" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$progress$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Progress"], {
                                                    value: row[col.key],
                                                    className: "h-2"
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                                    lineNumber: 454,
                                                    columnNumber: 27
                                                }, this) : row[col.key]
                                            }, col.key, false, {
                                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                                lineNumber: 450,
                                                columnNumber: 23
                                            }, this))
                                    }, idx, false, {
                                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                        lineNumber: 448,
                                        columnNumber: 19
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                lineNumber: 439,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                        lineNumber: 421,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                    lineNumber: 420,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                lineNumber: 419,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
        lineNumber: 397,
        columnNumber: 5
    }, this);
}
function CardRenderer({ component }) {
    const data = component.data;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
        className: `w-full ${data.variant === "elevated" ? "shadow-lg" : data.variant === "bordered" ? "border-2" : ""}`,
        children: [
            data.image && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "aspect-video w-full overflow-hidden rounded-t-lg bg-muted",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                    src: data.image,
                    alt: data.title,
                    className: "h-full w-full object-cover"
                }, void 0, false, {
                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                    lineNumber: 482,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                lineNumber: 481,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardHeader"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-start justify-between",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardTitle"], {
                                children: data.title
                            }, void 0, false, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                lineNumber: 487,
                                columnNumber: 11
                            }, this),
                            data.badge && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Badge"], {
                                children: data.badge
                            }, void 0, false, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                lineNumber: 488,
                                columnNumber: 26
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                        lineNumber: 486,
                        columnNumber: 9
                    }, this),
                    data.description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardDescription"], {
                        children: data.description
                    }, void 0, false, {
                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                        lineNumber: 490,
                        columnNumber: 30
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                lineNumber: 485,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardContent"], {
                children: typeof data.content === "string" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-sm text-muted-foreground",
                    children: data.content
                }, void 0, false, {
                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                    lineNumber: 494,
                    columnNumber: 11
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-2",
                    children: Object.entries(data.content).map(([key, value])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex justify-between text-sm",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-muted-foreground",
                                    children: [
                                        key,
                                        ":"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                    lineNumber: 499,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-medium",
                                    children: String(value)
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                    lineNumber: 500,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, key, true, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 498,
                            columnNumber: 15
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                    lineNumber: 496,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                lineNumber: 492,
                columnNumber: 7
            }, this),
            (data.footer || data.actions) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardFooter"], {
                className: "flex justify-between",
                children: [
                    data.footer && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs text-muted-foreground",
                        children: data.footer
                    }, void 0, false, {
                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                        lineNumber: 508,
                        columnNumber: 27
                    }, this),
                    data.actions && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-2",
                        children: data.actions.map((action)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                variant: action.variant,
                                size: "sm",
                                disabled: action.disabled,
                                children: action.label
                            }, action.id, false, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                lineNumber: 512,
                                columnNumber: 17
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                        lineNumber: 510,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                lineNumber: 507,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
        lineNumber: 479,
        columnNumber: 5
    }, this);
}
function ListRenderer({ component }) {
    const data = component.data;
    const [searchQuery, setSearchQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const filteredItems = data.searchable ? data.items.filter((item)=>item.title.toLowerCase().includes(searchQuery.toLowerCase()) || item.description?.toLowerCase().includes(searchQuery.toLowerCase())) : data.items;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
        className: "w-full",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardHeader"], {
                children: [
                    data.title && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardTitle"], {
                        children: data.title
                    }, void 0, false, {
                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                        lineNumber: 539,
                        columnNumber: 24
                    }, this),
                    data.description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardDescription"], {
                        children: data.description
                    }, void 0, false, {
                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                        lineNumber: 540,
                        columnNumber: 30
                    }, this),
                    data.searchable && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                className: "absolute left-2 top-2.5 h-4 w-4 text-muted-foreground"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                lineNumber: 543,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Input"], {
                                placeholder: "Search...",
                                value: searchQuery,
                                onChange: (e)=>setSearchQuery(e.target.value),
                                className: "pl-8"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                lineNumber: 544,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                        lineNumber: 542,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                lineNumber: 538,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardContent"], {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: `space-y-${data.variant === "compact" ? "1" : "2"}`,
                    children: filteredItems.map((item, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: `flex items-center justify-between p-3 rounded-lg hover:bg-accent cursor-pointer ${data.variant === "bordered" ? "border" : data.variant === "divided" && idx !== 0 ? "border-t" : ""}`,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-3 flex-1",
                                    children: [
                                        item.icon && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-muted-foreground",
                                            children: item.icon
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                            lineNumber: 558,
                                            columnNumber: 31
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex-1",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "font-medium",
                                                    children: item.title
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                                    lineNumber: 560,
                                                    columnNumber: 19
                                                }, this),
                                                item.description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-sm text-muted-foreground",
                                                    children: item.description
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                                    lineNumber: 561,
                                                    columnNumber: 40
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                            lineNumber: 559,
                                            columnNumber: 17
                                        }, this),
                                        item.badge && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$badge$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Badge"], {
                                            variant: "secondary",
                                            children: item.badge
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                            lineNumber: 563,
                                            columnNumber: 32
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                    lineNumber: 557,
                                    columnNumber: 15
                                }, this),
                                item.actions && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex gap-1 ml-2",
                                    children: item.actions.map((action)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                            variant: "ghost",
                                            size: "sm",
                                            children: action.label
                                        }, action.id, false, {
                                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                            lineNumber: 568,
                                            columnNumber: 21
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                    lineNumber: 566,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, item.id, true, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 551,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                    lineNumber: 549,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                lineNumber: 548,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
        lineNumber: 537,
        columnNumber: 5
    }, this);
}
function SlidesRenderer({ component }) {
    const data = component.data;
    const [currentSlide, setCurrentSlide] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const slide = data.slides[currentSlide];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
        className: "w-full",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardHeader"], {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center justify-between",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardTitle"], {
                                    children: data.title
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                    lineNumber: 597,
                                    columnNumber: 13
                                }, this),
                                data.author && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardDescription"], {
                                    children: [
                                        data.author,
                                        " ",
                                        data.date && `• ${data.date}`
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                    lineNumber: 599,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 596,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-sm text-muted-foreground",
                            children: [
                                currentSlide + 1,
                                " / ",
                                data.slides.length
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 604,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                    lineNumber: 595,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                lineNumber: 594,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardContent"], {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "aspect-video bg-muted rounded-lg p-8 flex flex-col justify-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-3xl font-bold mb-2",
                            children: slide.title
                        }, void 0, false, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 611,
                            columnNumber: 11
                        }, this),
                        slide.subtitle && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                            className: "text-xl text-muted-foreground mb-6",
                            children: slide.subtitle
                        }, void 0, false, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 612,
                            columnNumber: 30
                        }, this),
                        slide.image && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mb-4",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: slide.image,
                                alt: slide.title,
                                className: "max-h-64 rounded-lg"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                lineNumber: 615,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 614,
                            columnNumber: 13
                        }, this),
                        typeof slide.content === "string" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "prose prose-sm",
                            children: slide.content
                        }, void 0, false, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 619,
                            columnNumber: 13
                        }, this) : slide.layout === "bullets" && Array.isArray(slide.content) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                            className: "space-y-2",
                            children: slide.content.map((item, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    className: "flex items-start gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Circle$3e$__["Circle"], {
                                            className: "h-2 w-2 mt-1.5 fill-current"
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                            lineNumber: 624,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: item
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                            lineNumber: 625,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, idx, true, {
                                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                    lineNumber: 623,
                                    columnNumber: 17
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 621,
                            columnNumber: 13
                        }, this) : null
                    ]
                }, void 0, true, {
                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                    lineNumber: 610,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                lineNumber: 609,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardFooter"], {
                className: "flex justify-between",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                        variant: "outline",
                        size: "sm",
                        onClick: ()=>setCurrentSlide(Math.max(0, currentSlide - 1)),
                        disabled: currentSlide === 0,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
                                className: "h-4 w-4 mr-1"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                lineNumber: 634,
                                columnNumber: 11
                            }, this),
                            "Previous"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                        lineNumber: 633,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-1",
                        children: data.slides.map((_, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: `h-2 w-2 rounded-full ${idx === currentSlide ? "bg-primary" : "bg-muted"}`,
                                onClick: ()=>setCurrentSlide(idx)
                            }, idx, false, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                lineNumber: 639,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                        lineNumber: 637,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                        variant: "outline",
                        size: "sm",
                        onClick: ()=>setCurrentSlide(Math.min(data.slides.length - 1, currentSlide + 1)),
                        disabled: currentSlide === data.slides.length - 1,
                        children: [
                            "Next",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                className: "h-4 w-4 ml-1"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                lineNumber: 653,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                        lineNumber: 646,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                lineNumber: 632,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
        lineNumber: 593,
        columnNumber: 5
    }, this);
}
function ReportRenderer({ component }) {
    const data = component.data;
    const renderSection = (section)=>{
        switch(section.type){
            case "heading":
                const HeadingTag = `h${section.level || 2}`;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(HeadingTag, {
                    className: `font-bold mb-2 ${section.level === 1 ? "text-2xl" : section.level === 2 ? "text-xl" : "text-lg"}`,
                    children: section.content
                }, void 0, false, {
                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                    lineNumber: 671,
                    columnNumber: 16
                }, this);
            case "paragraph":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "mb-4 text-muted-foreground",
                    children: section.content
                }, void 0, false, {
                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                    lineNumber: 673,
                    columnNumber: 16
                }, this);
            case "divider":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$separator$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Separator"], {
                    className: "my-4"
                }, void 0, false, {
                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                    lineNumber: 675,
                    columnNumber: 16
                }, this);
            case "image":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                    src: section.content,
                    alt: "",
                    className: "rounded-lg mb-4 max-w-full"
                }, void 0, false, {
                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                    lineNumber: 677,
                    columnNumber: 16
                }, this);
            default:
                return null;
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
        className: "w-full",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardHeader"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-start justify-between",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardTitle"], {
                                        className: "text-2xl",
                                        children: data.title
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                        lineNumber: 688,
                                        columnNumber: 13
                                    }, this),
                                    data.subtitle && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardDescription"], {
                                        className: "text-base mt-1",
                                        children: data.subtitle
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                        lineNumber: 689,
                                        columnNumber: 31
                                    }, this),
                                    (data.author || data.date) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-sm text-muted-foreground mt-2",
                                        children: [
                                            data.author,
                                            " ",
                                            data.date && `• ${data.date}`
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                        lineNumber: 691,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                lineNumber: 687,
                                columnNumber: 11
                            }, this),
                            data.downloadable && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                variant: "outline",
                                size: "sm",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$download$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Download$3e$__["Download"], {
                                        className: "h-4 w-4 mr-2"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                        lineNumber: 698,
                                        columnNumber: 15
                                    }, this),
                                    "Download"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                lineNumber: 697,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                        lineNumber: 686,
                        columnNumber: 9
                    }, this),
                    data.summary && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-4 p-4 bg-muted rounded-lg",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                className: "font-semibold mb-2",
                                children: "Executive Summary"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                lineNumber: 705,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm text-muted-foreground",
                                children: data.summary
                            }, void 0, false, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                lineNumber: 706,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                        lineNumber: 704,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                lineNumber: 685,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardContent"], {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$scroll$2d$area$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ScrollArea"], {
                    className: "h-[500px] pr-4",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-4",
                        children: data.sections.map((section, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: renderSection(section)
                            }, idx, false, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                lineNumber: 714,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                        lineNumber: 712,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                    lineNumber: 711,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                lineNumber: 710,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
        lineNumber: 684,
        columnNumber: 5
    }, this);
}
function StatsGridRenderer({ component }) {
    const data = component.data;
    const getTrendIcon = (trend)=>{
        if (trend === "up") return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"], {
            className: "h-4 w-4 text-green-500"
        }, void 0, false, {
            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
            lineNumber: 731,
            columnNumber: 32
        }, this);
        if (trend === "down") return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingDown$3e$__["TrendingDown"], {
            className: "h-4 w-4 text-red-500"
        }, void 0, false, {
            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
            lineNumber: 732,
            columnNumber: 34
        }, this);
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__["Minus"], {
            className: "h-4 w-4 text-muted-foreground"
        }, void 0, false, {
            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
            lineNumber: 733,
            columnNumber: 12
        }, this);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full space-y-4",
        children: [
            data.title && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                className: "text-lg font-semibold",
                children: data.title
            }, void 0, false, {
                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                lineNumber: 738,
                columnNumber: 22
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `grid grid-cols-1 md:grid-cols-${data.columns || 2} lg:grid-cols-${data.columns || 4} gap-4`,
                children: data.metrics.map((metric, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardHeader"], {
                                className: "flex flex-row items-center justify-between space-y-0 pb-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardTitle"], {
                                        className: "text-sm font-medium",
                                        children: metric.label
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                        lineNumber: 743,
                                        columnNumber: 15
                                    }, this),
                                    getTrendIcon(metric.trend)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                lineNumber: 742,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardContent"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-2xl font-bold",
                                        children: metric.value
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                        lineNumber: 747,
                                        columnNumber: 15
                                    }, this),
                                    metric.change !== undefined && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: `text-xs flex items-center gap-1 mt-1 ${metric.change >= 0 ? "text-green-500" : "text-red-500"}`,
                                        children: [
                                            metric.change >= 0 ? "+" : "",
                                            metric.change,
                                            "%"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                        lineNumber: 749,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                lineNumber: 746,
                                columnNumber: 13
                            }, this)
                        ]
                    }, idx, true, {
                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                        lineNumber: 741,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                lineNumber: 739,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
        lineNumber: 737,
        columnNumber: 5
    }, this);
}
function TimelineRenderer({ component }) {
    const data = component.data;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
        className: "w-full",
        children: [
            data.title && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardHeader"], {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardTitle"], {
                    children: data.title
                }, void 0, false, {
                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                    lineNumber: 773,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                lineNumber: 772,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardContent"], {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-4",
                    children: data.events.map((event, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col items-center",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: `w-8 h-8 rounded-full ${event.color ? `bg-${event.color}-500` : "bg-primary"} flex items-center justify-center text-white`,
                                            children: idx + 1
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                            lineNumber: 781,
                                            columnNumber: 17
                                        }, this),
                                        idx !== data.events.length - 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-0.5 h-full bg-border mt-2"
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                            lineNumber: 784,
                                            columnNumber: 52
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                    lineNumber: 780,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex-1 pb-8",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-baseline gap-2 mb-1",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                    className: "font-semibold",
                                                    children: event.title
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                                    lineNumber: 788,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-xs text-muted-foreground",
                                                    children: event.date
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                                    lineNumber: 789,
                                                    columnNumber: 19
                                                }, this),
                                                event.time && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-xs text-muted-foreground",
                                                    children: [
                                                        "• ",
                                                        event.time
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                                    lineNumber: 790,
                                                    columnNumber: 34
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                            lineNumber: 787,
                                            columnNumber: 17
                                        }, this),
                                        event.description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm text-muted-foreground",
                                            children: event.description
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                            lineNumber: 792,
                                            columnNumber: 39
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                    lineNumber: 786,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, event.id, true, {
                            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                            lineNumber: 779,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                    lineNumber: 777,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                lineNumber: 776,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
        lineNumber: 770,
        columnNumber: 5
    }, this);
}
function MetricRenderer({ component }) {
    const data = component.data;
    const getVariantStyles = ()=>{
        switch(data.variant){
            case "success":
                return "border-green-500 bg-green-500/10";
            case "warning":
                return "border-yellow-500 bg-yellow-500/10";
            case "danger":
                return "border-red-500 bg-red-500/10";
            default:
                return "";
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
        className: `w-full ${getVariantStyles()}`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CardContent"], {
            className: "pt-6",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-start justify-between",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm text-muted-foreground mb-1",
                                children: data.label
                            }, void 0, false, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                lineNumber: 827,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-baseline gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-3xl font-bold",
                                        children: data.value
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                        lineNumber: 829,
                                        columnNumber: 15
                                    }, this),
                                    data.unit && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-muted-foreground",
                                        children: data.unit
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                        lineNumber: 830,
                                        columnNumber: 29
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                lineNumber: 828,
                                columnNumber: 13
                            }, this),
                            data.target && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mt-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex justify-between text-xs mb-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-muted-foreground",
                                                children: "Progress to target"
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                                lineNumber: 835,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    (Number(data.value) / data.target * 100).toFixed(0),
                                                    "%"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                                lineNumber: 836,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                        lineNumber: 834,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$src$2f$components$2f$ui$2f$progress$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Progress"], {
                                        value: Number(data.value) / data.target * 100,
                                        className: "h-2"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                        lineNumber: 838,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                lineNumber: 833,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                        lineNumber: 826,
                        columnNumber: 11
                    }, this),
                    data.change !== undefined && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `flex items-center gap-1 ${data.change >= 0 ? "text-green-500" : "text-red-500"}`,
                        children: [
                            data.change >= 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"], {
                                className: "h-4 w-4"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                lineNumber: 844,
                                columnNumber: 35
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingDown$3e$__["TrendingDown"], {
                                className: "h-4 w-4"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                lineNumber: 844,
                                columnNumber: 72
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-sm font-medium",
                                children: [
                                    Math.abs(data.change),
                                    "%"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                                lineNumber: 845,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                        lineNumber: 843,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
                lineNumber: 825,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
            lineNumber: 824,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Desktop/STHASI-T3/STHASI/src/lib/ui-components-registry.tsx",
        lineNumber: 823,
        columnNumber: 5
    }, this);
}
const UI_COMPONENTS_REGISTRY = {
    chart: ChartRenderer,
    form: FormRenderer,
    table: TableRenderer,
    card: CardRenderer,
    list: ListRenderer,
    slides: SlidesRenderer,
    report: ReportRenderer,
    "stats-grid": StatsGridRenderer,
    timeline: TimelineRenderer,
    metric: MetricRenderer
};
}),
"[project]/Desktop/STHASI-T3/STHASI/src/lib/mock-drive-data.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "mockActivityLogs",
    ()=>mockActivityLogs,
    "mockAnalytics",
    ()=>mockAnalytics,
    "mockComments",
    ()=>mockComments,
    "mockFileVersions",
    ()=>mockFileVersions,
    "mockFiles",
    ()=>mockFiles,
    "mockFolders",
    ()=>mockFolders,
    "mockShareSettings",
    ()=>mockShareSettings,
    "mockStorageQuota",
    ()=>mockStorageQuota
]);
const mockFolders = [
    {
        id: 'folder-1',
        name: 'Documents',
        parentId: null,
        color: '#3b82f6',
        icon: 'FileText',
        isShared: false,
        createdAt: new Date('2024-01-15'),
        modifiedAt: new Date('2024-11-05'),
        fileCount: 8,
        size: 15728640
    },
    {
        id: 'folder-2',
        name: 'Images',
        parentId: null,
        color: '#10b981',
        icon: 'Image',
        isShared: true,
        createdAt: new Date('2024-02-10'),
        modifiedAt: new Date('2024-11-06'),
        fileCount: 12,
        size: 52428800
    },
    {
        id: 'folder-3',
        name: 'Projects',
        parentId: null,
        color: '#f59e0b',
        icon: 'FolderGit2',
        isShared: false,
        createdAt: new Date('2024-03-20'),
        modifiedAt: new Date('2024-11-07'),
        fileCount: 25,
        size: 104857600
    },
    {
        id: 'folder-4',
        name: 'Work',
        parentId: 'folder-1',
        color: '#8b5cf6',
        icon: 'Briefcase',
        isShared: true,
        createdAt: new Date('2024-04-05'),
        modifiedAt: new Date('2024-11-04'),
        fileCount: 6,
        size: 7340032
    },
    {
        id: 'folder-5',
        name: 'Personal',
        parentId: 'folder-1',
        color: '#ec4899',
        icon: 'Heart',
        isShared: false,
        createdAt: new Date('2024-05-12'),
        modifiedAt: new Date('2024-11-03'),
        fileCount: 4,
        size: 3145728
    },
    {
        id: 'folder-6',
        name: 'Code Snippets',
        parentId: 'folder-3',
        color: '#06b6d4',
        icon: 'Code',
        isShared: false,
        createdAt: new Date('2024-06-18'),
        modifiedAt: new Date('2024-11-08'),
        fileCount: 15,
        size: 524288
    }
];
const mockFiles = [
    {
        id: 'file-1',
        name: 'Project Proposal.pdf',
        type: 'pdf',
        extension: 'pdf',
        size: 2097152,
        mimeType: 'application/pdf',
        url: '/mock/project-proposal.pdf',
        thumbnailUrl: '/mock/thumbnails/pdf-thumb.png',
        folderId: 'folder-4',
        isStarred: true,
        isShared: true,
        shareSettings: {
            fileId: 'file-1',
            isPublic: false,
            shareLink: 'https://drive.example.com/share/abc123',
            sharedWith: [
                {
                    userId: 'user-2',
                    email: 'jane.smith@example.com',
                    name: 'Jane Smith',
                    permission: 'view',
                    sharedAt: new Date('2024-10-16')
                },
                {
                    userId: 'user-3',
                    email: 'bob.jones@example.com',
                    name: 'Bob Jones',
                    permission: 'view',
                    sharedAt: new Date('2024-10-17')
                }
            ],
            permissions: [
                'view'
            ],
            allowDownload: true,
            allowComments: true
        },
        tags: [
            'work',
            'important',
            'q4-2024'
        ],
        uploadedAt: new Date('2024-10-15'),
        modifiedAt: new Date('2024-10-20'),
        accessedAt: new Date('2024-11-07'),
        uploadedBy: 'john.doe@example.com',
        description: 'Q4 2024 project proposal for client presentation',
        version: 3,
        conversationId: 'conv-123',
        messageId: 'msg-456'
    },
    {
        id: 'file-2',
        name: 'Design Mockup.fig',
        type: 'other',
        extension: 'fig',
        size: 8388608,
        mimeType: 'application/octet-stream',
        url: '/mock/design-mockup.fig',
        thumbnailUrl: '/mock/thumbnails/figma-thumb.png',
        folderId: 'folder-3',
        isStarred: true,
        isShared: false,
        tags: [
            'design',
            'ui',
            'mockup'
        ],
        uploadedAt: new Date('2024-09-22'),
        modifiedAt: new Date('2024-11-01'),
        accessedAt: new Date('2024-11-08'),
        uploadedBy: 'jane.smith@example.com',
        description: 'Latest UI design mockup for mobile app',
        version: 7
    },
    {
        id: 'file-3',
        name: 'Vacation Photo.jpg',
        type: 'image',
        extension: 'jpg',
        size: 4194304,
        mimeType: 'image/jpeg',
        url: '/mock/vacation-photo.jpg',
        thumbnailUrl: '/mock/thumbnails/vacation-thumb.jpg',
        folderId: 'folder-2',
        isStarred: false,
        isShared: true,
        shareSettings: {
            fileId: 'file-3',
            isPublic: true,
            shareLink: 'https://drive.example.com/public/xyz789',
            sharedWith: [],
            permissions: [
                'view'
            ],
            allowDownload: true,
            allowComments: false
        },
        tags: [
            'vacation',
            'summer',
            '2024'
        ],
        uploadedAt: new Date('2024-07-10'),
        modifiedAt: new Date('2024-07-10'),
        accessedAt: new Date('2024-10-15'),
        uploadedBy: 'john.doe@example.com',
        version: 1
    },
    {
        id: 'file-4',
        name: 'Meeting Notes.docx',
        type: 'document',
        extension: 'docx',
        size: 524288,
        mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        url: '/mock/meeting-notes.docx',
        folderId: 'folder-4',
        isStarred: false,
        isShared: true,
        tags: [
            'meeting',
            'notes',
            'team'
        ],
        uploadedAt: new Date('2024-11-05'),
        modifiedAt: new Date('2024-11-06'),
        accessedAt: new Date('2024-11-06'),
        uploadedBy: 'alice.johnson@example.com',
        description: 'Weekly team meeting notes',
        version: 2,
        conversationId: 'conv-789'
    },
    {
        id: 'file-5',
        name: 'Budget Analysis.xlsx',
        type: 'spreadsheet',
        extension: 'xlsx',
        size: 1048576,
        mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        url: '/mock/budget-analysis.xlsx',
        folderId: 'folder-4',
        isStarred: true,
        isShared: false,
        tags: [
            'finance',
            'budget',
            '2024'
        ],
        uploadedAt: new Date('2024-10-01'),
        modifiedAt: new Date('2024-11-03'),
        accessedAt: new Date('2024-11-08'),
        uploadedBy: 'bob.wilson@example.com',
        description: '2024 annual budget analysis and projections',
        version: 5
    },
    {
        id: 'file-6',
        name: 'React Component.tsx',
        type: 'code',
        extension: 'tsx',
        size: 16384,
        mimeType: 'text/plain',
        url: '/mock/react-component.tsx',
        folderId: 'folder-6',
        isStarred: true,
        isShared: false,
        tags: [
            'react',
            'typescript',
            'component'
        ],
        uploadedAt: new Date('2024-11-08'),
        modifiedAt: new Date('2024-11-08'),
        accessedAt: new Date('2024-11-08'),
        uploadedBy: 'john.doe@example.com',
        description: 'Reusable React component with TypeScript',
        version: 1,
        conversationId: 'conv-999'
    },
    {
        id: 'file-7',
        name: 'Presentation.pptx',
        type: 'presentation',
        extension: 'pptx',
        size: 6291456,
        mimeType: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        url: '/mock/presentation.pptx',
        folderId: 'folder-3',
        isStarred: false,
        isShared: true,
        tags: [
            'presentation',
            'client',
            'demo'
        ],
        uploadedAt: new Date('2024-10-25'),
        modifiedAt: new Date('2024-10-30'),
        accessedAt: new Date('2024-11-01'),
        uploadedBy: 'sarah.lee@example.com',
        description: 'Client demo presentation',
        version: 4
    },
    {
        id: 'file-8',
        name: 'Tutorial Video.mp4',
        type: 'video',
        extension: 'mp4',
        size: 31457280,
        mimeType: 'video/mp4',
        url: '/mock/tutorial-video.mp4',
        thumbnailUrl: '/mock/thumbnails/video-thumb.jpg',
        folderId: 'folder-3',
        isStarred: false,
        isShared: false,
        tags: [
            'tutorial',
            'video',
            'training'
        ],
        uploadedAt: new Date('2024-09-15'),
        modifiedAt: new Date('2024-09-15'),
        accessedAt: new Date('2024-10-20'),
        uploadedBy: 'mike.brown@example.com',
        description: 'Step-by-step tutorial video',
        version: 1
    },
    {
        id: 'file-9',
        name: 'Audio Recording.mp3',
        type: 'audio',
        extension: 'mp3',
        size: 5242880,
        mimeType: 'audio/mpeg',
        url: '/mock/audio-recording.mp3',
        folderId: null,
        isStarred: false,
        isShared: false,
        tags: [
            'audio',
            'recording',
            'interview'
        ],
        uploadedAt: new Date('2024-08-20'),
        modifiedAt: new Date('2024-08-20'),
        accessedAt: new Date('2024-09-10'),
        uploadedBy: 'john.doe@example.com',
        description: 'Interview recording',
        version: 1
    },
    {
        id: 'file-10',
        name: 'Archive.zip',
        type: 'archive',
        extension: 'zip',
        size: 15728640,
        mimeType: 'application/zip',
        url: '/mock/archive.zip',
        folderId: 'folder-3',
        isStarred: false,
        isShared: false,
        tags: [
            'archive',
            'backup'
        ],
        uploadedAt: new Date('2024-06-30'),
        modifiedAt: new Date('2024-06-30'),
        accessedAt: new Date('2024-07-15'),
        uploadedBy: 'john.doe@example.com',
        description: 'Project backup archive',
        version: 1
    },
    {
        id: 'file-11',
        name: 'Screenshot 2024.png',
        type: 'image',
        extension: 'png',
        size: 2097152,
        mimeType: 'image/png',
        url: '/mock/screenshot.png',
        thumbnailUrl: '/mock/thumbnails/screenshot-thumb.png',
        folderId: 'folder-2',
        isStarred: false,
        isShared: false,
        tags: [
            'screenshot'
        ],
        uploadedAt: new Date('2024-11-07'),
        modifiedAt: new Date('2024-11-07'),
        accessedAt: new Date('2024-11-07'),
        uploadedBy: 'john.doe@example.com',
        version: 1
    },
    {
        id: 'file-12',
        name: 'API Documentation.md',
        type: 'code',
        extension: 'md',
        size: 32768,
        mimeType: 'text/markdown',
        url: '/mock/api-docs.md',
        folderId: 'folder-6',
        isStarred: true,
        isShared: true,
        tags: [
            'documentation',
            'api',
            'markdown'
        ],
        uploadedAt: new Date('2024-11-01'),
        modifiedAt: new Date('2024-11-07'),
        accessedAt: new Date('2024-11-08'),
        uploadedBy: 'dev.team@example.com',
        description: 'Complete API documentation',
        version: 3
    }
];
const mockStorageQuota = {
    total: 107374182400,
    used: 85899345920,
    breakdown: {
        images: 21474836480,
        videos: 32212254720,
        documents: 16106127360,
        audio: 10737418240,
        other: 5368709120
    }
};
const mockAnalytics = {
    totalFiles: 152,
    totalFolders: 18,
    storageUsage: mockStorageQuota,
    recentUploads: [
        {
            date: '2024-11-08',
            count: 12,
            size: 24117248
        },
        {
            date: '2024-11-07',
            count: 8,
            size: 16777216
        },
        {
            date: '2024-11-06',
            count: 15,
            size: 31457280
        },
        {
            date: '2024-11-05',
            count: 10,
            size: 20971520
        },
        {
            date: '2024-11-04',
            count: 6,
            size: 10485760
        },
        {
            date: '2024-11-03',
            count: 9,
            size: 18874368
        },
        {
            date: '2024-11-02',
            count: 11,
            size: 23068672
        }
    ],
    mostAccessedFiles: [
        {
            file: mockFiles[0],
            accessCount: 45
        },
        {
            file: mockFiles[1],
            accessCount: 38
        },
        {
            file: mockFiles[4],
            accessCount: 32
        },
        {
            file: mockFiles[5],
            accessCount: 28
        },
        {
            file: mockFiles[11],
            accessCount: 25
        }
    ],
    fileTypeDistribution: [
        {
            type: 'image',
            count: 45,
            size: 21474836480,
            percentage: 25
        },
        {
            type: 'video',
            count: 12,
            size: 32212254720,
            percentage: 37.5
        },
        {
            type: 'document',
            count: 35,
            size: 16106127360,
            percentage: 18.75
        },
        {
            type: 'pdf',
            count: 18,
            size: 8053063680,
            percentage: 9.375
        },
        {
            type: 'code',
            count: 25,
            size: 524288,
            percentage: 0.6
        },
        {
            type: 'spreadsheet',
            count: 8,
            size: 4194304,
            percentage: 4.8
        },
        {
            type: 'presentation',
            count: 5,
            size: 2621440,
            percentage: 3
        },
        {
            type: 'audio',
            count: 3,
            size: 10737418240,
            percentage: 12.5
        },
        {
            type: 'archive',
            count: 1,
            size: 15728640,
            percentage: 1.8
        }
    ],
    unusedFiles: [
        mockFiles[8],
        mockFiles[9]
    ],
    duplicates: [
        [
            mockFiles[2]
        ],
        [
            mockFiles[10]
        ]
    ],
    storageGrowth: [
        {
            date: '2024-05-01',
            used: 32212254720
        },
        {
            date: '2024-06-01',
            used: 42949672960
        },
        {
            date: '2024-07-01',
            used: 53687091200
        },
        {
            date: '2024-08-01',
            used: 64424509440
        },
        {
            date: '2024-09-01',
            used: 70866960384
        },
        {
            date: '2024-10-01',
            used: 77309411328
        },
        {
            date: '2024-11-01',
            used: 85899345920
        }
    ]
};
const mockShareSettings = [
    {
        fileId: 'file-1',
        isPublic: true,
        shareLink: 'https://drive.example.com/share/abc123',
        expiresAt: new Date('2024-12-31'),
        permissions: [
            'view',
            'comment'
        ],
        sharedWith: [
            {
                userId: 'user-1',
                email: 'client@example.com',
                name: 'Client User',
                permission: 'view',
                sharedAt: new Date('2024-10-20')
            },
            {
                userId: 'user-2',
                email: 'team@example.com',
                name: 'Team Member',
                permission: 'edit',
                sharedAt: new Date('2024-10-21')
            }
        ],
        allowDownload: true,
        allowComments: true
    }
];
const mockActivityLogs = [
    {
        id: 'activity-1',
        type: 'upload',
        fileId: 'file-6',
        fileName: 'React Component.tsx',
        userId: 'user-123',
        userName: 'John Doe',
        timestamp: new Date('2024-11-08T10:30:00'),
        details: 'Uploaded new file'
    },
    {
        id: 'activity-2',
        type: 'share',
        fileId: 'file-1',
        fileName: 'Project Proposal.pdf',
        userId: 'user-123',
        userName: 'John Doe',
        timestamp: new Date('2024-11-07T15:45:00'),
        details: 'Shared with client@example.com'
    },
    {
        id: 'activity-3',
        type: 'edit',
        fileId: 'file-4',
        fileName: 'Meeting Notes.docx',
        userId: 'user-456',
        userName: 'Alice Johnson',
        timestamp: new Date('2024-11-06T09:20:00'),
        details: 'Modified document'
    },
    {
        id: 'activity-4',
        type: 'download',
        fileId: 'file-5',
        fileName: 'Budget Analysis.xlsx',
        userId: 'user-789',
        userName: 'Bob Wilson',
        timestamp: new Date('2024-11-08T14:10:00'),
        details: 'Downloaded file'
    }
];
const mockComments = [
    {
        id: 'comment-1',
        fileId: 'file-1',
        userId: 'user-1',
        userName: 'Client User',
        userAvatar: '/avatars/client.jpg',
        content: 'This looks great! Can we adjust the timeline on page 3?',
        createdAt: new Date('2024-10-22T11:30:00'),
        replies: [
            {
                id: 'comment-2',
                fileId: 'file-1',
                userId: 'user-123',
                userName: 'John Doe',
                content: 'Sure, I\'ll update it today.',
                createdAt: new Date('2024-10-22T14:20:00'),
                replies: [],
                isResolved: false
            }
        ],
        isResolved: true
    }
];
const mockFileVersions = [
    {
        id: 'version-1',
        fileId: 'file-1',
        versionNumber: 1,
        size: 1572864,
        url: '/mock/project-proposal-v1.pdf',
        createdAt: new Date('2024-10-15'),
        createdBy: 'john.doe@example.com',
        comment: 'Initial draft'
    },
    {
        id: 'version-2',
        fileId: 'file-1',
        versionNumber: 2,
        size: 1835008,
        url: '/mock/project-proposal-v2.pdf',
        createdAt: new Date('2024-10-18'),
        createdBy: 'john.doe@example.com',
        comment: 'Added budget section'
    },
    {
        id: 'version-3',
        fileId: 'file-1',
        versionNumber: 3,
        size: 2097152,
        url: '/mock/project-proposal-v3.pdf',
        createdAt: new Date('2024-10-20'),
        createdBy: 'john.doe@example.com',
        comment: 'Final version with timeline adjustments'
    }
];
}),
"[project]/Desktop/STHASI-T3/STHASI/src/lib/drive-utils.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "calculateStoragePercentage",
    ()=>calculateStoragePercentage,
    "canPreviewFile",
    ()=>canPreviewFile,
    "downloadFile",
    ()=>downloadFile,
    "downloadMultipleFiles",
    ()=>downloadMultipleFiles,
    "extractUniqueTags",
    ()=>extractUniqueTags,
    "filterFiles",
    ()=>filterFiles,
    "formatDate",
    ()=>formatDate,
    "formatFileSize",
    ()=>formatFileSize,
    "formatRelativeTime",
    ()=>formatRelativeTime,
    "generateShareLink",
    ()=>generateShareLink,
    "getFileIcon",
    ()=>getFileIcon,
    "getFileType",
    ()=>getFileType,
    "getFileTypeColor",
    ()=>getFileTypeColor,
    "groupFilesByDate",
    ()=>groupFilesByDate,
    "sortFiles",
    ()=>sortFiles,
    "validateFile",
    ()=>validateFile
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/lucide-react/dist/esm/icons/file-text.js [app-ssr] (ecmascript) <export default as FileText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Image$3e$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/lucide-react/dist/esm/icons/image.js [app-ssr] (ecmascript) <export default as Image>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$video$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Video$3e$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/lucide-react/dist/esm/icons/video.js [app-ssr] (ecmascript) <export default as Video>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$music$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Music$3e$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/lucide-react/dist/esm/icons/music.js [app-ssr] (ecmascript) <export default as Music>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$spreadsheet$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileSpreadsheet$3e$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/lucide-react/dist/esm/icons/file-spreadsheet.js [app-ssr] (ecmascript) <export default as FileSpreadsheet>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$presentation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Presentation$3e$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/lucide-react/dist/esm/icons/presentation.js [app-ssr] (ecmascript) <export default as Presentation>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$code$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileCode$3e$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/lucide-react/dist/esm/icons/file-code.js [app-ssr] (ecmascript) <export default as FileCode>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$archive$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Archive$3e$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/lucide-react/dist/esm/icons/archive.js [app-ssr] (ecmascript) <export default as Archive>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__File$3e$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/lucide-react/dist/esm/icons/file.js [app-ssr] (ecmascript) <export default as File>");
;
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = [
        'Bytes',
        'KB',
        'MB',
        'GB',
        'TB'
    ];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}
function getFileType(extension) {
    const ext = extension.toLowerCase();
    // Images
    if ([
        'jpg',
        'jpeg',
        'png',
        'gif',
        'bmp',
        'svg',
        'webp',
        'ico'
    ].includes(ext)) {
        return 'image';
    }
    // Videos
    if ([
        'mp4',
        'avi',
        'mov',
        'wmv',
        'flv',
        'mkv',
        'webm'
    ].includes(ext)) {
        return 'video';
    }
    // Audio
    if ([
        'mp3',
        'wav',
        'ogg',
        'flac',
        'aac',
        'm4a'
    ].includes(ext)) {
        return 'audio';
    }
    // Documents
    if ([
        'doc',
        'docx',
        'txt',
        'rtf',
        'odt'
    ].includes(ext)) {
        return 'document';
    }
    // Spreadsheets
    if ([
        'xls',
        'xlsx',
        'csv',
        'ods'
    ].includes(ext)) {
        return 'spreadsheet';
    }
    // Presentations
    if ([
        'ppt',
        'pptx',
        'odp',
        'key'
    ].includes(ext)) {
        return 'presentation';
    }
    // PDFs
    if (ext === 'pdf') {
        return 'pdf';
    }
    // Code
    if ([
        'js',
        'jsx',
        'ts',
        'tsx',
        'py',
        'java',
        'c',
        'cpp',
        'cs',
        'php',
        'rb',
        'go',
        'rs',
        'swift',
        'kt',
        'dart',
        'html',
        'css',
        'scss',
        'json',
        'xml',
        'yaml',
        'yml',
        'md',
        'sql',
        'sh',
        'bash'
    ].includes(ext)) {
        return 'code';
    }
    // Archives
    if ([
        'zip',
        'rar',
        '7z',
        'tar',
        'gz',
        'bz2',
        'xz'
    ].includes(ext)) {
        return 'archive';
    }
    return 'other';
}
function getFileIcon(type) {
    switch(type){
        case 'image':
            return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Image$3e$__["Image"];
        case 'video':
            return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$video$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Video$3e$__["Video"];
        case 'audio':
            return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$music$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Music$3e$__["Music"];
        case 'document':
        case 'pdf':
            return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"];
        case 'spreadsheet':
            return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$spreadsheet$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileSpreadsheet$3e$__["FileSpreadsheet"];
        case 'presentation':
            return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$presentation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Presentation$3e$__["Presentation"];
        case 'code':
            return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$code$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileCode$3e$__["FileCode"];
        case 'archive':
            return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$archive$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Archive$3e$__["Archive"];
        default:
            return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__File$3e$__["File"];
    }
}
function getFileTypeColor(type) {
    switch(type){
        case 'image':
            return 'text-green-500';
        case 'video':
            return 'text-purple-500';
        case 'audio':
            return 'text-pink-500';
        case 'document':
            return 'text-blue-500';
        case 'spreadsheet':
            return 'text-emerald-500';
        case 'presentation':
            return 'text-orange-500';
        case 'pdf':
            return 'text-red-500';
        case 'code':
            return 'text-cyan-500';
        case 'archive':
            return 'text-yellow-500';
        default:
            return 'text-gray-500';
    }
}
function formatRelativeTime(date) {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffSec = Math.floor(diffMs / 1000);
    const diffMin = Math.floor(diffSec / 60);
    const diffHour = Math.floor(diffMin / 60);
    const diffDay = Math.floor(diffHour / 24);
    if (diffSec < 60) return 'Just now';
    if (diffMin < 60) return `${diffMin} minute${diffMin > 1 ? 's' : ''} ago`;
    if (diffHour < 24) return `${diffHour} hour${diffHour > 1 ? 's' : ''} ago`;
    if (diffDay < 7) return `${diffDay} day${diffDay > 1 ? 's' : ''} ago`;
    if (diffDay < 30) return `${Math.floor(diffDay / 7)} week${Math.floor(diffDay / 7) > 1 ? 's' : ''} ago`;
    if (diffDay < 365) return `${Math.floor(diffDay / 30)} month${Math.floor(diffDay / 30) > 1 ? 's' : ''} ago`;
    return `${Math.floor(diffDay / 365)} year${Math.floor(diffDay / 365) > 1 ? 's' : ''} ago`;
}
function formatDate(date) {
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    }).format(date);
}
function filterFiles(files, filter) {
    if (!filter) return files;
    return files.filter((file)=>{
        // Text search
        if (filter.query) {
            const query = filter.query.toLowerCase();
            const matchesName = file.name.toLowerCase().includes(query);
            const matchesTags = file.tags.some((tag)=>tag.toLowerCase().includes(query));
            const matchesDescription = file.description?.toLowerCase().includes(query);
            if (!matchesName && !matchesTags && !matchesDescription) {
                return false;
            }
        }
        // File type filter
        if (filter.fileTypes.length > 0 && !filter.fileTypes.includes(file.type)) {
            return false;
        }
        // Date range filter
        if (filter.dateRange) {
            const fileDate = new Date(file.uploadedAt);
            if (fileDate < filter.dateRange.start || fileDate > filter.dateRange.end) {
                return false;
            }
        }
        // Size range filter
        if (filter.sizeRange) {
            if (file.size < filter.sizeRange.min || file.size > filter.sizeRange.max) {
                return false;
            }
        }
        // Tags filter
        if (filter.tags.length > 0) {
            const hasTag = filter.tags.some((tag)=>file.tags.includes(tag));
            if (!hasTag) return false;
        }
        // Folder filter
        if (filter.folderId !== undefined && file.folderId !== filter.folderId) {
            return false;
        }
        // Starred filter
        if (filter.isStarred !== undefined && file.isStarred !== filter.isStarred) {
            return false;
        }
        // Shared filter
        if (filter.isShared !== undefined && file.isShared !== filter.isShared) {
            return false;
        }
        // Uploaded by filter
        if (filter.uploadedBy && file.uploadedBy !== filter.uploadedBy) {
            return false;
        }
        return true;
    });
}
function sortFiles(files, sortBy, order) {
    const sorted = [
        ...files
    ].sort((a, b)=>{
        let comparison = 0;
        switch(sortBy){
            case 'name':
                comparison = a.name.localeCompare(b.name);
                break;
            case 'date':
                comparison = new Date(a.uploadedAt).getTime() - new Date(b.uploadedAt).getTime();
                break;
            case 'size':
                comparison = a.size - b.size;
                break;
            case 'type':
                comparison = a.type.localeCompare(b.type);
                break;
            case 'modified':
                comparison = new Date(a.modifiedAt).getTime() - new Date(b.modifiedAt).getTime();
                break;
        }
        return order === 'asc' ? comparison : -comparison;
    });
    return sorted;
}
function canPreviewFile(file) {
    return [
        'image',
        'pdf',
        'code',
        'document',
        'video',
        'audio'
    ].includes(file.type);
}
function generateShareLink(fileId) {
    return `https://drive.example.com/share/${fileId}`;
}
function calculateStoragePercentage(used, total) {
    return Math.round(used / total * 100);
}
function extractUniqueTags(files) {
    const tags = new Set();
    files.forEach((file)=>{
        file.tags.forEach((tag)=>tags.add(tag));
    });
    return Array.from(tags).sort();
}
function groupFilesByDate(files) {
    const groups = {
        today: [],
        yesterday: [],
        thisWeek: [],
        thisMonth: [],
        older: []
    };
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const weekAgo = new Date(today);
    weekAgo.setDate(weekAgo.getDate() - 7);
    const monthAgo = new Date(today);
    monthAgo.setMonth(monthAgo.getMonth() - 1);
    files.forEach((file)=>{
        const fileDate = new Date(file.uploadedAt);
        if (fileDate >= today) {
            groups.today.push(file);
        } else if (fileDate >= yesterday) {
            groups.yesterday.push(file);
        } else if (fileDate >= weekAgo) {
            groups.thisWeek.push(file);
        } else if (fileDate >= monthAgo) {
            groups.thisMonth.push(file);
        } else {
            groups.older.push(file);
        }
    });
    return groups;
}
function validateFile(file, maxSize, allowedTypes) {
    // Check size
    if (maxSize && file.size > maxSize) {
        return {
            valid: false,
            error: `File size exceeds ${formatFileSize(maxSize)}`
        };
    }
    // Check type
    if (allowedTypes && allowedTypes.length > 0) {
        const ext = file.name.split('.').pop()?.toLowerCase();
        if (!ext || !allowedTypes.includes(ext)) {
            return {
                valid: false,
                error: `File type not allowed. Allowed types: ${allowedTypes.join(', ')}`
            };
        }
    }
    return {
        valid: true
    };
}
async function downloadFile(file) {
    // In a real app, this would trigger an actual download
    console.log(`Downloading file: ${file.name}`);
    // Simulate download
    const link = document.createElement('a');
    link.href = file.url;
    link.download = file.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
async function downloadMultipleFiles(files) {
    console.log(`Downloading ${files.length} files as zip`);
// In a real app, this would create a zip and download
}
}),
"[project]/Desktop/STHASI-T3/STHASI/src/lib/mock-projects-data.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getAIInsightsByProjectId",
    ()=>getAIInsightsByProjectId,
    "getActivitiesByProjectId",
    ()=>getActivitiesByProjectId,
    "getCommentsByTaskId",
    ()=>getCommentsByTaskId,
    "getMilestonesByProjectId",
    ()=>getMilestonesByProjectId,
    "getNotificationsByUserId",
    ()=>getNotificationsByUserId,
    "getProjectById",
    ()=>getProjectById,
    "getTasksByProjectId",
    ()=>getTasksByProjectId,
    "getTeamMemberById",
    ()=>getTeamMemberById,
    "getWorkflowsByProjectId",
    ()=>getWorkflowsByProjectId,
    "mockAIInsights",
    ()=>mockAIInsights,
    "mockActivities",
    ()=>mockActivities,
    "mockComments",
    ()=>mockComments,
    "mockMilestones",
    ()=>mockMilestones,
    "mockNotifications",
    ()=>mockNotifications,
    "mockProjectAnalytics",
    ()=>mockProjectAnalytics,
    "mockProjectTemplates",
    ()=>mockProjectTemplates,
    "mockProjects",
    ()=>mockProjects,
    "mockSavedViews",
    ()=>mockSavedViews,
    "mockTasks",
    ()=>mockTasks,
    "mockTeamMembers",
    ()=>mockTeamMembers,
    "mockTimeEntries",
    ()=>mockTimeEntries,
    "mockWorkflows",
    ()=>mockWorkflows
]);
const mockTeamMembers = [
    {
        id: "user-1",
        name: "Sarah Chen",
        email: "sarah.chen@company.com",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
        role: "Product Manager",
        department: "Product",
        skills: [
            "Product Strategy",
            "UX Design",
            "Agile",
            "Roadmapping"
        ],
        availability: 100,
        hourlyRate: 120,
        currentWorkload: 35,
        maxCapacity: 40,
        timezone: "America/New_York",
        status: "active",
        joinedAt: new Date("2023-01-15")
    },
    {
        id: "user-2",
        name: "Marcus Johnson",
        email: "marcus.j@company.com",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus",
        role: "Senior Developer",
        department: "Engineering",
        skills: [
            "React",
            "Node.js",
            "TypeScript",
            "AWS",
            "GraphQL"
        ],
        availability: 100,
        hourlyRate: 150,
        currentWorkload: 38,
        maxCapacity: 40,
        timezone: "America/Los_Angeles",
        status: "active",
        joinedAt: new Date("2022-06-01")
    },
    {
        id: "user-3",
        name: "Elena Rodriguez",
        email: "elena.r@company.com",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elena",
        role: "UX/UI Designer",
        department: "Design",
        skills: [
            "Figma",
            "UI Design",
            "User Research",
            "Prototyping"
        ],
        availability: 75,
        hourlyRate: 110,
        currentWorkload: 30,
        maxCapacity: 40,
        timezone: "Europe/Madrid",
        status: "active",
        joinedAt: new Date("2023-03-20")
    },
    {
        id: "user-4",
        name: "David Kim",
        email: "david.kim@company.com",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
        role: "Backend Developer",
        department: "Engineering",
        skills: [
            "Python",
            "Django",
            "PostgreSQL",
            "Docker",
            "Redis"
        ],
        availability: 100,
        hourlyRate: 140,
        currentWorkload: 32,
        maxCapacity: 40,
        timezone: "America/Chicago",
        status: "busy",
        joinedAt: new Date("2022-09-10")
    },
    {
        id: "user-5",
        name: "Aisha Patel",
        email: "aisha.p@company.com",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aisha",
        role: "QA Engineer",
        department: "Quality Assurance",
        skills: [
            "Test Automation",
            "Selenium",
            "Jest",
            "Cypress"
        ],
        availability: 100,
        hourlyRate: 100,
        currentWorkload: 28,
        maxCapacity: 40,
        timezone: "Asia/Dubai",
        status: "active",
        joinedAt: new Date("2023-07-01")
    },
    {
        id: "user-6",
        name: "James Wilson",
        email: "james.w@company.com",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James",
        role: "DevOps Engineer",
        department: "Engineering",
        skills: [
            "Kubernetes",
            "CI/CD",
            "AWS",
            "Terraform",
            "Monitoring"
        ],
        availability: 100,
        hourlyRate: 145,
        currentWorkload: 36,
        maxCapacity: 40,
        timezone: "America/New_York",
        status: "active",
        joinedAt: new Date("2022-04-15")
    },
    {
        id: "user-7",
        name: "Yuki Tanaka",
        email: "yuki.t@company.com",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Yuki",
        role: "Data Scientist",
        department: "Data",
        skills: [
            "Python",
            "Machine Learning",
            "TensorFlow",
            "SQL",
            "R"
        ],
        availability: 80,
        hourlyRate: 160,
        currentWorkload: 32,
        maxCapacity: 40,
        timezone: "Asia/Tokyo",
        status: "active",
        joinedAt: new Date("2023-02-01")
    },
    {
        id: "user-8",
        name: "Oliver Brown",
        email: "oliver.b@company.com",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Oliver",
        role: "Marketing Manager",
        department: "Marketing",
        skills: [
            "Content Strategy",
            "SEO",
            "Analytics",
            "Social Media"
        ],
        availability: 100,
        hourlyRate: 95,
        currentWorkload: 30,
        maxCapacity: 40,
        timezone: "Europe/London",
        status: "away",
        joinedAt: new Date("2023-05-10")
    }
];
const mockProjects = [
    {
        id: "proj-1",
        name: "E-Commerce Platform Redesign",
        description: "Complete overhaul of the customer-facing e-commerce platform with focus on mobile-first design and improved checkout flow.",
        status: "active",
        priority: "high",
        visibility: "team",
        color: "#3b82f6",
        icon: "ShoppingCart",
        startDate: new Date("2024-10-01"),
        endDate: new Date("2025-03-31"),
        createdAt: new Date("2024-09-15"),
        updatedAt: new Date("2024-11-09"),
        ownerId: "user-1",
        teamMembers: [
            "user-1",
            "user-2",
            "user-3",
            "user-5"
        ],
        progress: 67,
        completedTasks: 42,
        totalTasks: 63,
        budget: {
            total: 250000,
            spent: 145000,
            remaining: 105000,
            currency: "USD",
            type: "fixed",
            startDate: new Date("2024-10-01"),
            endDate: new Date("2025-03-31"),
            lastUpdated: new Date("2024-11-09"),
            alertThreshold: 80,
            isOverBudget: false,
            categories: [
                {
                    id: "cat-1",
                    name: "Development",
                    allocated: 150000,
                    spent: 85000
                },
                {
                    id: "cat-2",
                    name: "Design",
                    allocated: 50000,
                    spent: 32000
                },
                {
                    id: "cat-3",
                    name: "Testing",
                    allocated: 30000,
                    spent: 18000
                },
                {
                    id: "cat-4",
                    name: "Infrastructure",
                    allocated: 20000,
                    spent: 10000
                }
            ]
        },
        tags: [
            "e-commerce",
            "redesign",
            "mobile",
            "Q1-2025"
        ],
        settings: {
            defaultView: "board",
            enableTimeTracking: true,
            enableBudgetTracking: true,
            enableClientAccess: false,
            autoArchiveCompletedTasks: true,
            notifications: {
                emailNotifications: true,
                slackNotifications: true,
                taskAssignments: true,
                statusChanges: true,
                comments: true,
                deadlines: true,
                budgetAlerts: true
            },
            workflowStages: [
                {
                    id: "stage-1",
                    name: "Backlog",
                    color: "#94a3b8",
                    order: 1,
                    isDefault: true
                },
                {
                    id: "stage-2",
                    name: "To Do",
                    color: "#64748b",
                    order: 2
                },
                {
                    id: "stage-3",
                    name: "In Progress",
                    color: "#3b82f6",
                    order: 3
                },
                {
                    id: "stage-4",
                    name: "In Review",
                    color: "#f59e0b",
                    order: 4
                },
                {
                    id: "stage-5",
                    name: "Done",
                    color: "#10b981",
                    order: 5
                }
            ]
        },
        health: {
            overall: "good",
            schedule: "on-track",
            budget: "on-budget",
            scope: "on-scope",
            teamMorale: "high",
            riskScore: 25,
            lastUpdated: new Date("2024-11-09")
        },
        integrations: [
            {
                id: "int-1",
                type: "github",
                projectId: "proj-1",
                enabled: true,
                config: {
                    repo: "company/ecommerce-frontend"
                },
                status: "connected",
                lastSync: new Date("2024-11-09T10:30:00"),
                connectedAt: new Date("2024-10-01"),
                connectedBy: "user-2"
            },
            {
                id: "int-2",
                type: "figma",
                projectId: "proj-1",
                enabled: true,
                config: {
                    fileId: "abc123xyz"
                },
                status: "connected",
                lastSync: new Date("2024-11-09T09:15:00"),
                connectedAt: new Date("2024-10-01"),
                connectedBy: "user-3"
            }
        ]
    },
    {
        id: "proj-2",
        name: "AI-Powered Analytics Dashboard",
        description: "Development of an advanced analytics dashboard with AI-driven insights, predictive modeling, and real-time data visualization.",
        status: "active",
        priority: "urgent",
        visibility: "team",
        color: "#8b5cf6",
        icon: "BarChart",
        startDate: new Date("2024-09-01"),
        endDate: new Date("2025-02-28"),
        createdAt: new Date("2024-08-20"),
        updatedAt: new Date("2024-11-10"),
        ownerId: "user-1",
        teamMembers: [
            "user-1",
            "user-2",
            "user-4",
            "user-7"
        ],
        progress: 78,
        completedTasks: 56,
        totalTasks: 72,
        budget: {
            total: 180000,
            spent: 125000,
            remaining: 55000,
            currency: "USD",
            type: "time-and-materials",
            startDate: new Date("2024-09-01"),
            endDate: new Date("2025-02-28"),
            lastUpdated: new Date("2024-11-10"),
            alertThreshold: 85,
            isOverBudget: false
        },
        tags: [
            "AI",
            "analytics",
            "dashboard",
            "data-viz"
        ],
        settings: {
            defaultView: "gantt",
            enableTimeTracking: true,
            enableBudgetTracking: true,
            enableClientAccess: true,
            autoArchiveCompletedTasks: false,
            notifications: {
                emailNotifications: true,
                slackNotifications: true,
                taskAssignments: true,
                statusChanges: true,
                comments: true,
                deadlines: true,
                budgetAlerts: true
            },
            workflowStages: [
                {
                    id: "stage-1",
                    name: "Backlog",
                    color: "#94a3b8",
                    order: 1
                },
                {
                    id: "stage-2",
                    name: "Ready",
                    color: "#64748b",
                    order: 2
                },
                {
                    id: "stage-3",
                    name: "Development",
                    color: "#3b82f6",
                    order: 3
                },
                {
                    id: "stage-4",
                    name: "Review",
                    color: "#f59e0b",
                    order: 4
                },
                {
                    id: "stage-5",
                    name: "Testing",
                    color: "#ec4899",
                    order: 5
                },
                {
                    id: "stage-6",
                    name: "Deployed",
                    color: "#10b981",
                    order: 6
                }
            ]
        },
        health: {
            overall: "excellent",
            schedule: "on-track",
            budget: "on-budget",
            scope: "on-scope",
            teamMorale: "high",
            riskScore: 15,
            lastUpdated: new Date("2024-11-10")
        }
    },
    {
        id: "proj-3",
        name: "Mobile App Development",
        description: "Native mobile applications for iOS and Android with offline-first architecture and seamless cloud sync.",
        status: "planning",
        priority: "medium",
        visibility: "team",
        color: "#06b6d4",
        icon: "Smartphone",
        startDate: new Date("2025-01-15"),
        endDate: new Date("2025-08-31"),
        createdAt: new Date("2024-11-01"),
        updatedAt: new Date("2024-11-08"),
        ownerId: "user-1",
        teamMembers: [
            "user-1",
            "user-2",
            "user-3",
            "user-5",
            "user-6"
        ],
        progress: 12,
        completedTasks: 5,
        totalTasks: 42,
        budget: {
            total: 320000,
            spent: 15000,
            remaining: 305000,
            currency: "USD",
            type: "fixed",
            startDate: new Date("2025-01-15"),
            endDate: new Date("2025-08-31"),
            lastUpdated: new Date("2024-11-08"),
            alertThreshold: 75,
            isOverBudget: false
        },
        tags: [
            "mobile",
            "iOS",
            "Android",
            "app"
        ],
        settings: {
            defaultView: "list",
            enableTimeTracking: true,
            enableBudgetTracking: true,
            enableClientAccess: false,
            autoArchiveCompletedTasks: true,
            notifications: {
                emailNotifications: true,
                slackNotifications: false,
                taskAssignments: true,
                statusChanges: true,
                comments: false,
                deadlines: true,
                budgetAlerts: true
            },
            workflowStages: [
                {
                    id: "stage-1",
                    name: "Backlog",
                    color: "#94a3b8",
                    order: 1
                },
                {
                    id: "stage-2",
                    name: "To Do",
                    color: "#64748b",
                    order: 2
                },
                {
                    id: "stage-3",
                    name: "In Progress",
                    color: "#3b82f6",
                    order: 3
                },
                {
                    id: "stage-4",
                    name: "Done",
                    color: "#10b981",
                    order: 4
                }
            ]
        },
        health: {
            overall: "good",
            schedule: "on-track",
            budget: "on-budget",
            scope: "on-scope",
            teamMorale: "medium",
            riskScore: 30,
            lastUpdated: new Date("2024-11-08")
        }
    },
    {
        id: "proj-4",
        name: "Marketing Campaign Q4 2024",
        description: "Multi-channel marketing campaign for product launch including social media, email, and content marketing.",
        status: "completed",
        priority: "high",
        visibility: "organization",
        color: "#f59e0b",
        icon: "Megaphone",
        startDate: new Date("2024-08-01"),
        endDate: new Date("2024-10-31"),
        createdAt: new Date("2024-07-15"),
        updatedAt: new Date("2024-10-31"),
        ownerId: "user-8",
        teamMembers: [
            "user-8",
            "user-3"
        ],
        progress: 100,
        completedTasks: 38,
        totalTasks: 38,
        budget: {
            total: 75000,
            spent: 72000,
            remaining: 3000,
            currency: "USD",
            type: "fixed",
            startDate: new Date("2024-08-01"),
            endDate: new Date("2024-10-31"),
            lastUpdated: new Date("2024-10-31"),
            alertThreshold: 90,
            isOverBudget: false
        },
        tags: [
            "marketing",
            "campaign",
            "Q4",
            "launch"
        ],
        settings: {
            defaultView: "calendar",
            enableTimeTracking: false,
            enableBudgetTracking: true,
            enableClientAccess: false,
            autoArchiveCompletedTasks: true,
            notifications: {
                emailNotifications: true,
                slackNotifications: true,
                taskAssignments: true,
                statusChanges: true,
                comments: true,
                deadlines: true,
                budgetAlerts: true
            },
            workflowStages: [
                {
                    id: "stage-1",
                    name: "Planning",
                    color: "#94a3b8",
                    order: 1
                },
                {
                    id: "stage-2",
                    name: "In Progress",
                    color: "#3b82f6",
                    order: 2
                },
                {
                    id: "stage-3",
                    name: "Review",
                    color: "#f59e0b",
                    order: 3
                },
                {
                    id: "stage-4",
                    name: "Published",
                    color: "#10b981",
                    order: 4
                }
            ]
        },
        health: {
            overall: "excellent",
            schedule: "on-track",
            budget: "on-budget",
            scope: "on-scope",
            teamMorale: "high",
            riskScore: 5,
            lastUpdated: new Date("2024-10-31")
        }
    },
    {
        id: "proj-5",
        name: "Infrastructure Migration to Cloud",
        description: "Migration of on-premise infrastructure to AWS with focus on scalability, security, and cost optimization.",
        status: "on-hold",
        priority: "medium",
        visibility: "team",
        color: "#ef4444",
        icon: "Cloud",
        startDate: new Date("2024-11-01"),
        endDate: new Date("2025-06-30"),
        createdAt: new Date("2024-10-01"),
        updatedAt: new Date("2024-11-05"),
        ownerId: "user-6",
        teamMembers: [
            "user-6",
            "user-4",
            "user-2"
        ],
        progress: 8,
        completedTasks: 3,
        totalTasks: 37,
        budget: {
            total: 200000,
            spent: 8000,
            remaining: 192000,
            currency: "USD",
            type: "fixed",
            startDate: new Date("2024-11-01"),
            endDate: new Date("2025-06-30"),
            lastUpdated: new Date("2024-11-05"),
            alertThreshold: 80,
            isOverBudget: false
        },
        tags: [
            "infrastructure",
            "cloud",
            "AWS",
            "migration"
        ],
        settings: {
            defaultView: "gantt",
            enableTimeTracking: true,
            enableBudgetTracking: true,
            enableClientAccess: false,
            autoArchiveCompletedTasks: false,
            notifications: {
                emailNotifications: true,
                slackNotifications: true,
                taskAssignments: true,
                statusChanges: true,
                comments: true,
                deadlines: true,
                budgetAlerts: true
            },
            workflowStages: [
                {
                    id: "stage-1",
                    name: "Planning",
                    color: "#94a3b8",
                    order: 1
                },
                {
                    id: "stage-2",
                    name: "Setup",
                    color: "#64748b",
                    order: 2
                },
                {
                    id: "stage-3",
                    name: "Migration",
                    color: "#3b82f6",
                    order: 3
                },
                {
                    id: "stage-4",
                    name: "Testing",
                    color: "#f59e0b",
                    order: 4
                },
                {
                    id: "stage-5",
                    name: "Complete",
                    color: "#10b981",
                    order: 5
                }
            ]
        },
        health: {
            overall: "at-risk",
            schedule: "at-risk",
            budget: "on-budget",
            scope: "on-scope",
            teamMorale: "medium",
            riskScore: 55,
            lastUpdated: new Date("2024-11-05")
        }
    }
];
const mockTasks = [
    // E-Commerce Platform Redesign Tasks
    {
        id: "task-1",
        projectId: "proj-1",
        title: "Design new product listing page",
        description: "Create responsive design for product listing with advanced filtering and sorting options",
        status: "completed",
        priority: "high",
        assigneeIds: [
            "user-3"
        ],
        reporterId: "user-1",
        startDate: new Date("2024-10-05"),
        dueDate: new Date("2024-10-20"),
        completedAt: new Date("2024-10-18"),
        createdAt: new Date("2024-10-01"),
        updatedAt: new Date("2024-10-18"),
        progress: 100,
        estimatedHours: 24,
        actualHours: 22,
        tags: [
            "design",
            "ui",
            "frontend"
        ],
        commentCount: 8,
        attachmentCount: 3
    },
    {
        id: "task-2",
        projectId: "proj-1",
        title: "Implement shopping cart functionality",
        description: "Build cart system with add/remove items, quantity updates, and price calculations",
        status: "in-progress",
        priority: "high",
        assigneeIds: [
            "user-2"
        ],
        reporterId: "user-1",
        startDate: new Date("2024-10-15"),
        dueDate: new Date("2024-11-15"),
        createdAt: new Date("2024-10-10"),
        updatedAt: new Date("2024-11-09"),
        progress: 70,
        estimatedHours: 40,
        actualHours: 28,
        tags: [
            "development",
            "frontend",
            "feature"
        ],
        commentCount: 12,
        attachmentCount: 1,
        dependencies: [
            {
                taskId: "task-1",
                type: "blocked-by"
            }
        ]
    },
    {
        id: "task-3",
        projectId: "proj-1",
        title: "Setup payment gateway integration",
        description: "Integrate Stripe for payment processing with support for multiple payment methods",
        status: "in-review",
        priority: "urgent",
        assigneeIds: [
            "user-2",
            "user-4"
        ],
        reporterId: "user-1",
        startDate: new Date("2024-10-20"),
        dueDate: new Date("2024-11-10"),
        createdAt: new Date("2024-10-15"),
        updatedAt: new Date("2024-11-08"),
        progress: 90,
        estimatedHours: 32,
        actualHours: 35,
        tags: [
            "development",
            "backend",
            "payments"
        ],
        commentCount: 15,
        attachmentCount: 2
    },
    {
        id: "task-4",
        projectId: "proj-1",
        title: "Mobile checkout flow optimization",
        description: "Optimize checkout process for mobile devices with one-tap payment options",
        status: "todo",
        priority: "high",
        assigneeIds: [
            "user-3"
        ],
        reporterId: "user-1",
        dueDate: new Date("2024-11-25"),
        createdAt: new Date("2024-10-25"),
        updatedAt: new Date("2024-10-25"),
        progress: 0,
        estimatedHours: 20,
        tags: [
            "design",
            "mobile",
            "ux"
        ],
        commentCount: 3,
        attachmentCount: 0
    },
    {
        id: "task-5",
        projectId: "proj-1",
        title: "Performance testing and optimization",
        description: "Conduct load testing and optimize page load times for better user experience",
        status: "todo",
        priority: "medium",
        assigneeIds: [
            "user-5"
        ],
        reporterId: "user-1",
        dueDate: new Date("2024-12-15"),
        createdAt: new Date("2024-11-01"),
        updatedAt: new Date("2024-11-01"),
        progress: 0,
        estimatedHours: 30,
        tags: [
            "testing",
            "performance",
            "qa"
        ],
        commentCount: 1,
        attachmentCount: 0
    },
    // AI Analytics Dashboard Tasks
    {
        id: "task-6",
        projectId: "proj-2",
        title: "Design data visualization components",
        description: "Create reusable chart components for various data types and metrics",
        status: "completed",
        priority: "high",
        assigneeIds: [
            "user-3"
        ],
        reporterId: "user-1",
        startDate: new Date("2024-09-05"),
        dueDate: new Date("2024-09-20"),
        completedAt: new Date("2024-09-19"),
        createdAt: new Date("2024-09-01"),
        updatedAt: new Date("2024-09-19"),
        progress: 100,
        estimatedHours: 30,
        actualHours: 28,
        tags: [
            "design",
            "charts",
            "ui"
        ],
        commentCount: 10,
        attachmentCount: 5
    },
    {
        id: "task-7",
        projectId: "proj-2",
        title: "Implement ML prediction models",
        description: "Develop and train machine learning models for predictive analytics",
        status: "in-progress",
        priority: "urgent",
        assigneeIds: [
            "user-7"
        ],
        reporterId: "user-1",
        startDate: new Date("2024-09-15"),
        dueDate: new Date("2024-11-30"),
        createdAt: new Date("2024-09-10"),
        updatedAt: new Date("2024-11-10"),
        progress: 75,
        estimatedHours: 80,
        actualHours: 62,
        tags: [
            "ai",
            "ml",
            "backend"
        ],
        commentCount: 18,
        attachmentCount: 4
    },
    {
        id: "task-8",
        projectId: "proj-2",
        title: "Real-time data streaming setup",
        description: "Configure WebSocket connections for live data updates",
        status: "completed",
        priority: "high",
        assigneeIds: [
            "user-4"
        ],
        reporterId: "user-1",
        startDate: new Date("2024-10-01"),
        dueDate: new Date("2024-10-25"),
        completedAt: new Date("2024-10-24"),
        createdAt: new Date("2024-09-25"),
        updatedAt: new Date("2024-10-24"),
        progress: 100,
        estimatedHours: 35,
        actualHours: 38,
        tags: [
            "backend",
            "realtime",
            "websockets"
        ],
        commentCount: 9,
        attachmentCount: 2
    },
    {
        id: "task-9",
        projectId: "proj-2",
        title: "Dashboard customization features",
        description: "Allow users to create custom dashboard layouts and save preferences",
        status: "in-progress",
        priority: "medium",
        assigneeIds: [
            "user-2"
        ],
        reporterId: "user-1",
        startDate: new Date("2024-10-20"),
        dueDate: new Date("2024-11-20"),
        createdAt: new Date("2024-10-15"),
        updatedAt: new Date("2024-11-10"),
        progress: 60,
        estimatedHours: 28,
        actualHours: 18,
        tags: [
            "frontend",
            "feature",
            "ux"
        ],
        commentCount: 7,
        attachmentCount: 1
    },
    {
        id: "task-10",
        projectId: "proj-2",
        title: "Export and reporting functionality",
        description: "Enable data export in multiple formats (PDF, Excel, CSV) with scheduled reports",
        status: "todo",
        priority: "medium",
        assigneeIds: [
            "user-2"
        ],
        reporterId: "user-1",
        dueDate: new Date("2024-12-10"),
        createdAt: new Date("2024-11-01"),
        updatedAt: new Date("2024-11-01"),
        progress: 0,
        estimatedHours: 25,
        tags: [
            "feature",
            "export",
            "reports"
        ],
        commentCount: 2,
        attachmentCount: 0
    },
    // Mobile App Development Tasks
    {
        id: "task-11",
        projectId: "proj-3",
        title: "Define app architecture and tech stack",
        description: "Research and document technical decisions for mobile app development",
        status: "completed",
        priority: "urgent",
        assigneeIds: [
            "user-2",
            "user-6"
        ],
        reporterId: "user-1",
        startDate: new Date("2024-11-01"),
        dueDate: new Date("2024-11-10"),
        completedAt: new Date("2024-11-08"),
        createdAt: new Date("2024-11-01"),
        updatedAt: new Date("2024-11-08"),
        progress: 100,
        estimatedHours: 16,
        actualHours: 14,
        tags: [
            "planning",
            "architecture"
        ],
        commentCount: 22,
        attachmentCount: 6
    },
    {
        id: "task-12",
        projectId: "proj-3",
        title: "Create UI mockups for core screens",
        description: "Design high-fidelity mockups for main app screens following platform guidelines",
        status: "in-progress",
        priority: "high",
        assigneeIds: [
            "user-3"
        ],
        reporterId: "user-1",
        startDate: new Date("2024-11-08"),
        dueDate: new Date("2024-11-30"),
        createdAt: new Date("2024-11-05"),
        updatedAt: new Date("2024-11-10"),
        progress: 45,
        estimatedHours: 40,
        actualHours: 18,
        tags: [
            "design",
            "mockups",
            "ui"
        ],
        commentCount: 11,
        attachmentCount: 8
    }
];
const mockMilestones = [
    {
        id: "milestone-1",
        projectId: "proj-1",
        name: "Design Phase Complete",
        description: "All UI/UX designs approved and ready for development",
        dueDate: new Date("2024-11-15"),
        completedAt: new Date("2024-11-12"),
        status: "completed",
        progress: 100,
        dependentTasks: [
            "task-1",
            "task-4"
        ],
        createdAt: new Date("2024-10-01"),
        updatedAt: new Date("2024-11-12"),
        createdBy: "user-1"
    },
    {
        id: "milestone-2",
        projectId: "proj-1",
        name: "MVP Launch",
        description: "Minimum viable product released to beta users",
        dueDate: new Date("2025-01-15"),
        status: "in-progress",
        progress: 65,
        dependentTasks: [
            "task-2",
            "task-3"
        ],
        createdAt: new Date("2024-10-01"),
        updatedAt: new Date("2024-11-09"),
        createdBy: "user-1"
    },
    {
        id: "milestone-3",
        projectId: "proj-1",
        name: "Full Production Release",
        description: "Complete platform launch to all customers",
        dueDate: new Date("2025-03-31"),
        status: "upcoming",
        progress: 0,
        createdAt: new Date("2024-10-01"),
        updatedAt: new Date("2024-10-01"),
        createdBy: "user-1"
    },
    {
        id: "milestone-4",
        projectId: "proj-2",
        name: "Alpha Release",
        description: "Internal testing version with core analytics features",
        dueDate: new Date("2024-11-30"),
        status: "in-progress",
        progress: 85,
        dependentTasks: [
            "task-7",
            "task-8",
            "task-9"
        ],
        createdAt: new Date("2024-09-01"),
        updatedAt: new Date("2024-11-10"),
        createdBy: "user-1"
    },
    {
        id: "milestone-5",
        projectId: "proj-2",
        name: "AI Models Deployed",
        description: "All ML models trained, tested, and deployed to production",
        dueDate: new Date("2025-01-15"),
        status: "in-progress",
        progress: 70,
        dependentTasks: [
            "task-7"
        ],
        createdAt: new Date("2024-09-01"),
        updatedAt: new Date("2024-11-10"),
        createdBy: "user-1"
    }
];
const mockTimeEntries = [
    {
        id: "time-1",
        taskId: "task-2",
        projectId: "proj-1",
        userId: "user-2",
        type: "task",
        startTime: new Date("2024-11-09T09:00:00"),
        endTime: new Date("2024-11-09T12:30:00"),
        duration: 210,
        description: "Implemented cart state management and item operations",
        billable: true,
        rate: 150,
        createdAt: new Date("2024-11-09T09:00:00"),
        updatedAt: new Date("2024-11-09T12:30:00")
    },
    {
        id: "time-2",
        taskId: "task-2",
        projectId: "proj-1",
        userId: "user-2",
        type: "task",
        startTime: new Date("2024-11-09T14:00:00"),
        endTime: new Date("2024-11-09T17:00:00"),
        duration: 180,
        description: "Added cart persistence and sync functionality",
        billable: true,
        rate: 150,
        createdAt: new Date("2024-11-09T14:00:00"),
        updatedAt: new Date("2024-11-09T17:00:00")
    },
    {
        id: "time-3",
        taskId: "task-7",
        projectId: "proj-2",
        userId: "user-7",
        type: "task",
        startTime: new Date("2024-11-10T10:00:00"),
        endTime: new Date("2024-11-10T13:00:00"),
        duration: 180,
        description: "Training and validating prediction models",
        billable: true,
        rate: 160,
        createdAt: new Date("2024-11-10T10:00:00"),
        updatedAt: new Date("2024-11-10T13:00:00")
    },
    {
        id: "time-4",
        taskId: "task-3",
        projectId: "proj-1",
        userId: "user-4",
        type: "task",
        startTime: new Date("2024-11-08T09:30:00"),
        endTime: new Date("2024-11-08T12:00:00"),
        duration: 150,
        description: "Backend API integration for payment processing",
        billable: true,
        rate: 140,
        createdAt: new Date("2024-11-08T09:30:00"),
        updatedAt: new Date("2024-11-08T12:00:00")
    }
];
const mockActivities = [
    {
        id: "activity-1",
        projectId: "proj-1",
        type: "task_completed",
        userId: "user-3",
        timestamp: new Date("2024-11-12T15:30:00"),
        description: "completed task 'Design new product listing page'",
        taskId: "task-1"
    },
    {
        id: "activity-2",
        projectId: "proj-1",
        type: "comment_added",
        userId: "user-2",
        timestamp: new Date("2024-11-09T16:45:00"),
        description: "added a comment on 'Implement shopping cart functionality'",
        taskId: "task-2"
    },
    {
        id: "activity-3",
        projectId: "proj-1",
        type: "task_updated",
        userId: "user-2",
        timestamp: new Date("2024-11-09T14:20:00"),
        description: "updated progress on 'Implement shopping cart functionality' to 70%",
        taskId: "task-2"
    },
    {
        id: "activity-4",
        projectId: "proj-2",
        type: "milestone_reached",
        userId: "user-1",
        timestamp: new Date("2024-11-10T11:00:00"),
        description: "reached milestone 'Alpha Release' - 85% complete",
        metadata: {
            milestoneId: "milestone-4"
        }
    },
    {
        id: "activity-5",
        projectId: "proj-1",
        type: "member_added",
        userId: "user-1",
        timestamp: new Date("2024-11-05T09:15:00"),
        description: "added Elena Rodriguez to the project",
        metadata: {
            addedMemberId: "user-3"
        }
    },
    {
        id: "activity-6",
        projectId: "proj-2",
        type: "file_uploaded",
        userId: "user-7",
        timestamp: new Date("2024-11-08T13:30:00"),
        description: "uploaded 'ML_Model_Performance_Report.pdf'",
        documentId: "doc-3"
    },
    {
        id: "activity-7",
        projectId: "proj-1",
        type: "status_changed",
        userId: "user-2",
        timestamp: new Date("2024-11-08T10:00:00"),
        description: "moved 'Setup payment gateway integration' to In Review",
        taskId: "task-3"
    },
    {
        id: "activity-8",
        projectId: "proj-3",
        type: "task_created",
        userId: "user-1",
        timestamp: new Date("2024-11-05T14:00:00"),
        description: "created task 'Create UI mockups for core screens'",
        taskId: "task-12"
    }
];
const mockComments = [
    {
        id: "comment-1",
        projectId: "proj-1",
        taskId: "task-2",
        content: "Great progress on the cart! The state management looks solid. Let's make sure we handle edge cases like empty cart and max quantity limits.",
        authorId: "user-1",
        createdAt: new Date("2024-11-09T16:45:00"),
        reactions: [
            {
                emoji: "👍",
                userId: "user-2",
                createdAt: new Date("2024-11-09T16:50:00")
            },
            {
                emoji: "🎯",
                userId: "user-3",
                createdAt: new Date("2024-11-09T17:00:00")
            }
        ]
    },
    {
        id: "comment-2",
        projectId: "proj-1",
        taskId: "task-2",
        parentId: "comment-1",
        content: "Absolutely! I've added validation for both cases. Also implementing cart item limit warnings.",
        authorId: "user-2",
        mentions: [
            "user-1"
        ],
        createdAt: new Date("2024-11-09T17:15:00")
    },
    {
        id: "comment-3",
        projectId: "proj-1",
        taskId: "task-3",
        content: "Payment integration is looking good. We need to test all payment methods before moving to production. @user-5 can you add this to your testing queue?",
        authorId: "user-1",
        mentions: [
            "user-5"
        ],
        createdAt: new Date("2024-11-08T14:30:00"),
        reactions: [
            {
                emoji: "✅",
                userId: "user-5",
                createdAt: new Date("2024-11-08T15:00:00")
            }
        ]
    },
    {
        id: "comment-4",
        projectId: "proj-2",
        taskId: "task-7",
        content: "Model accuracy has improved to 94.2% after the latest training run. Should we proceed with deployment?",
        authorId: "user-7",
        createdAt: new Date("2024-11-10T11:30:00"),
        reactions: [
            {
                emoji: "🚀",
                userId: "user-1",
                createdAt: new Date("2024-11-10T12:00:00")
            },
            {
                emoji: "🎉",
                userId: "user-2",
                createdAt: new Date("2024-11-10T12:15:00")
            }
        ]
    },
    {
        id: "comment-5",
        projectId: "proj-2",
        taskId: "task-7",
        parentId: "comment-4",
        content: "Excellent work! Yes, let's deploy to staging first for integration testing. @user-4 can you help with the deployment setup?",
        authorId: "user-1",
        mentions: [
            "user-4"
        ],
        createdAt: new Date("2024-11-10T12:00:00")
    }
];
const mockProjectAnalytics = {
    "proj-1": {
        projectId: "proj-1",
        period: {
            start: new Date("2024-10-01"),
            end: new Date("2024-11-10")
        },
        tasksCompleted: 42,
        tasksInProgress: 8,
        tasksOverdue: 2,
        completionRate: 67,
        velocityTrend: [
            5,
            7,
            8,
            6,
            9,
            7
        ],
        totalTimeLogged: 856,
        averageTaskDuration: 20.4,
        timeByCategory: {
            "Development": 520,
            "Design": 186,
            "Testing": 95,
            "Meetings": 55
        },
        budgetUtilization: 58,
        costPerTask: 3452,
        projectedOverage: 0,
        teamUtilization: 87.5,
        memberContributions: [
            {
                memberId: "user-1",
                tasksCompleted: 8,
                hoursLogged: 120,
                commentsPosted: 45,
                filesUploaded: 12
            },
            {
                memberId: "user-2",
                tasksCompleted: 18,
                hoursLogged: 342,
                commentsPosted: 67,
                filesUploaded: 8
            },
            {
                memberId: "user-3",
                tasksCompleted: 12,
                hoursLogged: 248,
                commentsPosted: 34,
                filesUploaded: 28
            },
            {
                memberId: "user-5",
                tasksCompleted: 4,
                hoursLogged: 146,
                commentsPosted: 22,
                filesUploaded: 15
            }
        ],
        taskRevisionRate: 12,
        onTimeDeliveryRate: 88,
        predictedCompletion: new Date("2025-03-25"),
        riskFactors: [
            {
                type: "Resource Availability",
                level: "low",
                description: "One team member on vacation next month",
                impact: "May cause minor delays in design reviews",
                mitigation: "Assign backup reviewer",
                probability: 30
            },
            {
                type: "Technical Complexity",
                level: "medium",
                description: "Payment integration complexity higher than estimated",
                impact: "Could delay MVP by 1-2 weeks",
                mitigation: "Add additional developer to payment team",
                probability: 45
            }
        ],
        recommendations: [
            "Consider adding one more QA resource for final testing phase",
            "Schedule design review sessions earlier to avoid bottlenecks",
            "Frontend development is ahead of schedule - consider starting mobile optimization early"
        ]
    },
    "proj-2": {
        projectId: "proj-2",
        period: {
            start: new Date("2024-09-01"),
            end: new Date("2024-11-10")
        },
        tasksCompleted: 56,
        tasksInProgress: 12,
        tasksOverdue: 1,
        completionRate: 78,
        velocityTrend: [
            6,
            8,
            9,
            11,
            10,
            12
        ],
        totalTimeLogged: 1245,
        averageTaskDuration: 22.2,
        timeByCategory: {
            "Development": 680,
            "ML/AI": 385,
            "Design": 125,
            "Testing": 55
        },
        budgetUtilization: 69,
        costPerTask: 2232,
        teamUtilization: 92,
        memberContributions: [
            {
                memberId: "user-1",
                tasksCompleted: 10,
                hoursLogged: 145,
                commentsPosted: 78,
                filesUploaded: 18
            },
            {
                memberId: "user-2",
                tasksCompleted: 22,
                hoursLogged: 412,
                commentsPosted: 92,
                filesUploaded: 14
            },
            {
                memberId: "user-4",
                tasksCompleted: 14,
                hoursLogged: 318,
                commentsPosted: 56,
                filesUploaded: 11
            },
            {
                memberId: "user-7",
                tasksCompleted: 10,
                hoursLogged: 370,
                commentsPosted: 48,
                filesUploaded: 22
            }
        ],
        taskRevisionRate: 8,
        onTimeDeliveryRate: 94,
        predictedCompletion: new Date("2025-02-20"),
        riskFactors: [
            {
                type: "Performance",
                level: "low",
                description: "Dashboard load time with large datasets",
                impact: "User experience degradation",
                mitigation: "Implement data pagination and caching",
                probability: 25
            }
        ],
        recommendations: [
            "Project is ahead of schedule - consider adding advanced features",
            "ML model performance is excellent - document the process for future projects",
            "Team velocity is increasing - maintain current sprint structure"
        ]
    }
};
const mockAIInsights = [
    {
        id: "insight-1",
        projectId: "proj-1",
        type: "prediction",
        category: "timeline",
        title: "Project on Track for Early Completion",
        description: "Based on current velocity, the project is likely to complete 6 days ahead of schedule. Consider allocating resources to additional features or moving the release date forward.",
        confidence: 87,
        actionable: true,
        suggestedActions: [
            "Review feature backlog for quick wins",
            "Start planning post-launch improvements",
            "Consider early beta release"
        ],
        generatedAt: new Date("2024-11-10T08:00:00")
    },
    {
        id: "insight-2",
        projectId: "proj-1",
        type: "warning",
        category: "resources",
        title: "Potential QA Bottleneck Detected",
        description: "Testing tasks are accumulating faster than they're being completed. QA team utilization is at 95%, which may cause delays in the next sprint.",
        confidence: 78,
        actionable: true,
        suggestedActions: [
            "Add temporary QA contractor",
            "Enable developers to write more unit tests",
            "Prioritize automated testing setup"
        ],
        generatedAt: new Date("2024-11-09T14:00:00")
    },
    {
        id: "insight-3",
        projectId: "proj-2",
        type: "recommendation",
        category: "quality",
        title: "Code Review Coverage Excellent",
        description: "All code changes are being reviewed within 4 hours on average. This is contributing to the low revision rate and high quality metrics.",
        confidence: 92,
        actionable: false,
        generatedAt: new Date("2024-11-10T09:00:00")
    },
    {
        id: "insight-4",
        projectId: "proj-2",
        type: "suggestion",
        category: "budget",
        title: "Budget Optimization Opportunity",
        description: "Current spending rate suggests you'll finish under budget by approximately $15,000. Consider investing in additional infrastructure or tooling.",
        confidence: 81,
        actionable: true,
        suggestedActions: [
            "Upgrade monitoring tools",
            "Add performance optimization sprint",
            "Invest in team training/certifications"
        ],
        generatedAt: new Date("2024-11-08T10:00:00")
    },
    {
        id: "insight-5",
        projectId: "proj-5",
        type: "warning",
        category: "risk",
        title: "Project on Hold - Resource Reallocation Needed",
        description: "This project has been on hold for 5 days. Consider reallocating team members to active projects or addressing the blockers to resume work.",
        confidence: 95,
        actionable: true,
        suggestedActions: [
            "Schedule stakeholder meeting to resolve blockers",
            "Temporarily assign team to other projects",
            "Update project timeline and communicate to stakeholders"
        ],
        generatedAt: new Date("2024-11-10T07:00:00")
    }
];
const mockNotifications = [
    {
        id: "notif-1",
        userId: "user-1",
        type: "task_completed",
        title: "Task Completed",
        message: "Elena Rodriguez completed 'Design new product listing page'",
        projectId: "proj-1",
        taskId: "task-1",
        read: false,
        createdAt: new Date("2024-11-12T15:30:00"),
        priority: "medium",
        actionUrl: "/projects/proj-1/tasks/task-1"
    },
    {
        id: "notif-2",
        userId: "user-1",
        type: "comment_added",
        title: "New Comment",
        message: "Marcus Johnson replied to your comment on 'Implement shopping cart functionality'",
        projectId: "proj-1",
        taskId: "task-2",
        read: false,
        createdAt: new Date("2024-11-09T17:15:00"),
        priority: "low",
        actionUrl: "/projects/proj-1/tasks/task-2#comment-2"
    },
    {
        id: "notif-3",
        userId: "user-5",
        type: "task_updated",
        title: "You were mentioned",
        message: "Sarah Chen mentioned you in 'Setup payment gateway integration'",
        projectId: "proj-1",
        taskId: "task-3",
        read: true,
        readAt: new Date("2024-11-08T15:00:00"),
        createdAt: new Date("2024-11-08T14:30:00"),
        priority: "high",
        actionUrl: "/projects/proj-1/tasks/task-3#comment-3"
    },
    {
        id: "notif-4",
        userId: "user-1",
        type: "milestone_reached",
        title: "Milestone Progress",
        message: "Alpha Release milestone is now 85% complete",
        projectId: "proj-2",
        read: false,
        createdAt: new Date("2024-11-10T11:00:00"),
        priority: "medium",
        actionUrl: "/projects/proj-2/milestones/milestone-4"
    },
    {
        id: "notif-5",
        userId: "user-1",
        type: "project_updated",
        title: "Budget Alert",
        message: "E-Commerce Platform Redesign has reached 58% of allocated budget",
        projectId: "proj-1",
        read: true,
        readAt: new Date("2024-11-09T10:00:00"),
        createdAt: new Date("2024-11-09T09:00:00"),
        priority: "high",
        actionUrl: "/projects/proj-1/budget"
    }
];
const mockProjectTemplates = [
    {
        id: "template-1",
        name: "Software Development Project",
        description: "Complete template for software development projects with standard phases and tasks",
        category: "Engineering",
        icon: "Code",
        color: "#3b82f6",
        defaultSettings: {
            defaultView: "board",
            enableTimeTracking: true,
            enableBudgetTracking: true,
            enableClientAccess: false,
            autoArchiveCompletedTasks: true,
            notifications: {
                emailNotifications: true,
                slackNotifications: true,
                taskAssignments: true,
                statusChanges: true,
                comments: true,
                deadlines: true,
                budgetAlerts: true
            },
            workflowStages: [
                {
                    id: "1",
                    name: "Backlog",
                    color: "#94a3b8",
                    order: 1
                },
                {
                    id: "2",
                    name: "Ready",
                    color: "#64748b",
                    order: 2
                },
                {
                    id: "3",
                    name: "In Development",
                    color: "#3b82f6",
                    order: 3
                },
                {
                    id: "4",
                    name: "Code Review",
                    color: "#f59e0b",
                    order: 4
                },
                {
                    id: "5",
                    name: "Testing",
                    color: "#ec4899",
                    order: 5
                },
                {
                    id: "6",
                    name: "Done",
                    color: "#10b981",
                    order: 6
                }
            ]
        },
        defaultTasks: [
            {
                title: "Requirements gathering and documentation",
                priority: "high",
                estimatedHours: 16
            },
            {
                title: "Technical architecture design",
                priority: "high",
                estimatedHours: 24,
                dependencies: [
                    0
                ]
            },
            {
                title: "Database schema design",
                priority: "high",
                estimatedHours: 12,
                dependencies: [
                    1
                ]
            },
            {
                title: "API development",
                priority: "high",
                estimatedHours: 80,
                dependencies: [
                    2
                ]
            },
            {
                title: "Frontend development",
                priority: "high",
                estimatedHours: 120,
                dependencies: [
                    3
                ]
            },
            {
                title: "Unit testing",
                priority: "medium",
                estimatedHours: 40,
                dependencies: [
                    4
                ]
            },
            {
                title: "Integration testing",
                priority: "medium",
                estimatedHours: 32,
                dependencies: [
                    5
                ]
            },
            {
                title: "Deployment and release",
                priority: "high",
                estimatedHours: 16,
                dependencies: [
                    6
                ]
            }
        ],
        defaultMilestones: [
            {
                name: "Requirements Complete",
                daysFromStart: 7
            },
            {
                name: "Design Phase Complete",
                daysFromStart: 21
            },
            {
                name: "Development Complete",
                daysFromStart: 75
            },
            {
                name: "Testing Complete",
                daysFromStart: 90
            },
            {
                name: "Production Release",
                daysFromStart: 100
            }
        ],
        createdBy: "user-1",
        createdAt: new Date("2024-01-15"),
        updatedAt: new Date("2024-08-20"),
        usageCount: 24,
        isPublic: true,
        tags: [
            "software",
            "development",
            "agile"
        ]
    },
    {
        id: "template-2",
        name: "Marketing Campaign",
        description: "Template for planning and executing marketing campaigns across multiple channels",
        category: "Marketing",
        icon: "Megaphone",
        color: "#f59e0b",
        defaultSettings: {
            defaultView: "calendar",
            enableTimeTracking: false,
            enableBudgetTracking: true,
            enableClientAccess: true,
            autoArchiveCompletedTasks: true,
            notifications: {
                emailNotifications: true,
                slackNotifications: true,
                taskAssignments: true,
                statusChanges: true,
                comments: true,
                deadlines: true,
                budgetAlerts: true
            },
            workflowStages: [
                {
                    id: "1",
                    name: "Planning",
                    color: "#94a3b8",
                    order: 1
                },
                {
                    id: "2",
                    name: "Content Creation",
                    color: "#3b82f6",
                    order: 2
                },
                {
                    id: "3",
                    name: "Review",
                    color: "#f59e0b",
                    order: 3
                },
                {
                    id: "4",
                    name: "Published",
                    color: "#10b981",
                    order: 4
                }
            ]
        },
        defaultTasks: [
            {
                title: "Define campaign goals and KPIs",
                priority: "high",
                estimatedHours: 8
            },
            {
                title: "Identify target audience",
                priority: "high",
                estimatedHours: 6
            },
            {
                title: "Create content calendar",
                priority: "high",
                estimatedHours: 10,
                dependencies: [
                    0,
                    1
                ]
            },
            {
                title: "Design creative assets",
                priority: "high",
                estimatedHours: 40,
                dependencies: [
                    2
                ]
            },
            {
                title: "Write copy and content",
                priority: "high",
                estimatedHours: 30,
                dependencies: [
                    2
                ]
            },
            {
                title: "Setup tracking and analytics",
                priority: "medium",
                estimatedHours: 8
            },
            {
                title: "Launch campaign",
                priority: "high",
                estimatedHours: 4,
                dependencies: [
                    3,
                    4,
                    5
                ]
            },
            {
                title: "Monitor and optimize",
                priority: "medium",
                estimatedHours: 20,
                dependencies: [
                    6
                ]
            }
        ],
        defaultMilestones: [
            {
                name: "Campaign Strategy Approved",
                daysFromStart: 7
            },
            {
                name: "Content Created",
                daysFromStart: 21
            },
            {
                name: "Campaign Launch",
                daysFromStart: 30
            },
            {
                name: "Campaign Complete",
                daysFromStart: 90
            }
        ],
        createdBy: "user-8",
        createdAt: new Date("2024-03-10"),
        updatedAt: new Date("2024-09-15"),
        usageCount: 18,
        isPublic: true,
        tags: [
            "marketing",
            "campaign",
            "content"
        ]
    },
    {
        id: "template-3",
        name: "Product Launch",
        description: "Comprehensive template for coordinating product launches across teams",
        category: "Product",
        icon: "Rocket",
        color: "#8b5cf6",
        defaultSettings: {
            defaultView: "gantt",
            enableTimeTracking: true,
            enableBudgetTracking: true,
            enableClientAccess: false,
            autoArchiveCompletedTasks: false,
            notifications: {
                emailNotifications: true,
                slackNotifications: true,
                taskAssignments: true,
                statusChanges: true,
                comments: true,
                deadlines: true,
                budgetAlerts: true
            },
            workflowStages: [
                {
                    id: "1",
                    name: "Planning",
                    color: "#94a3b8",
                    order: 1
                },
                {
                    id: "2",
                    name: "In Progress",
                    color: "#3b82f6",
                    order: 2
                },
                {
                    id: "3",
                    name: "Review",
                    color: "#f59e0b",
                    order: 3
                },
                {
                    id: "4",
                    name: "Complete",
                    color: "#10b981",
                    order: 4
                }
            ]
        },
        defaultTasks: [
            {
                title: "Define product positioning",
                priority: "urgent",
                estimatedHours: 16,
                assignToRole: "Product Manager"
            },
            {
                title: "Create go-to-market strategy",
                priority: "urgent",
                estimatedHours: 20,
                dependencies: [
                    0
                ]
            },
            {
                title: "Prepare marketing materials",
                priority: "high",
                estimatedHours: 60,
                assignToRole: "Marketing Manager",
                dependencies: [
                    1
                ]
            },
            {
                title: "Sales enablement and training",
                priority: "high",
                estimatedHours: 24,
                dependencies: [
                    1
                ]
            },
            {
                title: "Customer documentation",
                priority: "high",
                estimatedHours: 40
            },
            {
                title: "Beta testing program",
                priority: "high",
                estimatedHours: 80
            },
            {
                title: "PR and media outreach",
                priority: "medium",
                estimatedHours: 30,
                dependencies: [
                    2
                ]
            },
            {
                title: "Launch event planning",
                priority: "medium",
                estimatedHours: 50,
                dependencies: [
                    2
                ]
            }
        ],
        defaultMilestones: [
            {
                name: "Strategy Finalized",
                daysFromStart: 14
            },
            {
                name: "Beta Launch",
                daysFromStart: 45
            },
            {
                name: "Public Launch",
                daysFromStart: 90
            }
        ],
        createdBy: "user-1",
        createdAt: new Date("2024-02-20"),
        updatedAt: new Date("2024-10-05"),
        usageCount: 12,
        isPublic: true,
        tags: [
            "product",
            "launch",
            "gtm"
        ]
    }
];
const mockWorkflows = [
    {
        id: "workflow-1",
        projectId: "proj-1",
        name: "Auto-assign QA on code review completion",
        description: "Automatically assigns QA engineer when a task moves to 'In Review' status",
        enabled: true,
        trigger: "status_changed",
        conditions: [
            {
                field: "status",
                operator: "equals",
                value: "in-review"
            }
        ],
        actions: [
            {
                type: "assign_task",
                config: {
                    assigneeId: "user-5"
                }
            },
            {
                type: "send_notification",
                config: {
                    recipientId: "user-5",
                    message: "New task ready for QA review"
                }
            }
        ],
        executionCount: 23,
        lastExecuted: new Date("2024-11-08T10:00:00"),
        createdAt: new Date("2024-10-01"),
        createdBy: "user-1"
    },
    {
        id: "workflow-2",
        projectId: "proj-1",
        name: "Budget threshold alert",
        description: "Send alert to project owner when budget reaches 80%",
        enabled: true,
        trigger: "budget_threshold",
        conditions: [
            {
                field: "budgetUtilization",
                operator: "greater-than",
                value: 80
            }
        ],
        actions: [
            {
                type: "send_email",
                config: {
                    recipientId: "user-1",
                    subject: "Budget Alert: 80% Threshold Reached",
                    template: "budget-alert"
                }
            },
            {
                type: "post_comment",
                config: {
                    target: "project",
                    message: "Budget has reached 80% utilization. Please review spending."
                }
            }
        ],
        executionCount: 0,
        createdAt: new Date("2024-10-01"),
        createdBy: "user-1"
    },
    {
        id: "workflow-3",
        projectId: "proj-2",
        name: "Deadline reminder",
        description: "Send reminder 2 days before task deadline",
        enabled: true,
        trigger: "deadline_approaching",
        actions: [
            {
                type: "send_notification",
                config: {
                    recipientType: "assignees",
                    message: "Task deadline in 2 days"
                }
            }
        ],
        executionCount: 47,
        lastExecuted: new Date("2024-11-08T08:00:00"),
        createdAt: new Date("2024-09-01"),
        createdBy: "user-1"
    }
];
const mockSavedViews = [
    {
        id: "view-1",
        name: "My Active Tasks",
        type: "task",
        filters: {
            status: [
                "todo",
                "in-progress"
            ],
            assignees: [
                "user-1"
            ]
        },
        sortBy: "dueDate",
        sortOrder: "asc",
        isDefault: true,
        createdBy: "user-1",
        createdAt: new Date("2024-10-01")
    },
    {
        id: "view-2",
        name: "High Priority Tasks",
        type: "task",
        filters: {
            priority: [
                "high",
                "urgent"
            ],
            status: [
                "todo",
                "in-progress",
                "in-review"
            ]
        },
        sortBy: "priority",
        sortOrder: "desc",
        createdBy: "user-1",
        createdAt: new Date("2024-10-05")
    },
    {
        id: "view-3",
        name: "Active Projects",
        type: "project",
        filters: {
            status: [
                "active"
            ]
        },
        sortBy: "updatedAt",
        sortOrder: "desc",
        createdBy: "user-1",
        createdAt: new Date("2024-09-15")
    },
    {
        id: "view-4",
        name: "Overdue Tasks",
        type: "task",
        filters: {
            isOverdue: true,
            status: [
                "todo",
                "in-progress"
            ]
        },
        sortBy: "dueDate",
        sortOrder: "asc",
        createdBy: "user-1",
        createdAt: new Date("2024-10-20")
    }
];
function getProjectById(id) {
    return mockProjects.find((p)=>p.id === id);
}
function getTasksByProjectId(projectId) {
    return mockTasks.filter((t)=>t.projectId === projectId);
}
function getMilestonesByProjectId(projectId) {
    return mockMilestones.filter((m)=>m.projectId === projectId);
}
function getActivitiesByProjectId(projectId) {
    return mockActivities.filter((a)=>a.projectId === projectId);
}
function getCommentsByTaskId(taskId) {
    return mockComments.filter((c)=>c.taskId === taskId);
}
function getTeamMemberById(id) {
    return mockTeamMembers.find((m)=>m.id === id);
}
function getNotificationsByUserId(userId) {
    return mockNotifications.filter((n)=>n.userId === userId);
}
function getAIInsightsByProjectId(projectId) {
    return mockAIInsights.filter((i)=>i.projectId === projectId);
}
function getWorkflowsByProjectId(projectId) {
    return mockWorkflows.filter((w)=>w.projectId === projectId);
}
}),
"[project]/Desktop/STHASI-T3/STHASI/src/lib/mock-data.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "initialMessages",
    ()=>initialMessages,
    "mockGenerativeResponses",
    ()=>mockGenerativeResponses,
    "mockReasoning",
    ()=>mockReasoning,
    "mockResponses",
    ()=>mockResponses,
    "mockSources",
    ()=>mockSources,
    "mockTools",
    ()=>mockTools,
    "suggestions",
    ()=>suggestions
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$nanoid$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Desktop/STHASI-T3/STHASI/node_modules/nanoid/index.js [app-ssr] (ecmascript) <locals>");
;
const mockSources = [
    {
        href: "https://web.dev/articles/vitals",
        title: "Web Vitals - Essential metrics for a healthy site"
    },
    {
        href: "https://react.dev/learn",
        title: "React Documentation - Learn React"
    },
    {
        href: "https://developer.mozilla.org/en-US/docs/Web/Performance",
        title: "MDN Web Performance"
    }
];
const mockReasoning = {
    content: `First, I need to understand what aspects of web development the user is interested in.\n\nGiven the broad nature of the question, I should cover multiple important areas: performance, security, UX, and development practices.\n\nI'll structure the response with clear headings and bullet points for readability.\n\nEach section should be actionable and provide concrete examples rather than abstract concepts.`,
    duration: 2340
};
const mockTools = [
    {
        name: "web_search",
        description: "Search the web for current best practices",
        status: "completed",
        parameters: {
            query: "modern web development best practices 2025"
        },
        result: "Found 5 relevant articles from authoritative sources"
    },
    {
        name: "code_analyzer",
        description: "Analyze code patterns and suggest improvements",
        status: "completed",
        parameters: {
            language: "typescript",
            pattern: "react-hooks"
        },
        result: "Identified 3 optimization opportunities"
    }
];
const initialMessages = [
    {
        key: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$nanoid$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["nanoid"])(),
        from: "user",
        versions: [
            {
                id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$nanoid$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["nanoid"])(),
                content: "What are the best practices for building modern web applications?"
            },
            {
                id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$nanoid$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["nanoid"])(),
                content: "Can you explain modern web development best practices?"
            }
        ]
    },
    {
        key: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$nanoid$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["nanoid"])(),
        from: "assistant",
        versions: [
            {
                id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$nanoid$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["nanoid"])(),
                content: `When building modern web applications, here are some key best practices to follow:

## Performance
- **Code Splitting**: Load only what you need when you need it
- **Image Optimization**: Use modern formats like WebP and lazy loading
- **Caching Strategies**: Implement proper HTTP caching and service workers

## Security
- **HTTPS Everywhere**: Always use SSL/TLS
- **Input Validation**: Never trust user input
- **CORS Configuration**: Properly configure cross-origin requests

## User Experience
- **Responsive Design**: Mobile-first approach
- **Accessibility**: Follow WCAG guidelines
- **Loading States**: Always show feedback to users

## Development
- **TypeScript**: Type safety prevents bugs
- **Testing**: Unit, integration, and E2E tests
- **Version Control**: Use Git with meaningful commits

Would you like me to dive deeper into any of these areas?`
            },
            {
                id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$STHASI$2d$T3$2f$STHASI$2f$node_modules$2f$nanoid$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["nanoid"])(),
                content: `Here are the essential best practices for modern web development:

### 🚀 Performance First
Optimize your bundle size, use lazy loading, and implement proper caching strategies. Every millisecond counts!

### 🔒 Security Matters
Always use HTTPS, validate inputs, and keep dependencies updated. Security should never be an afterthought.

### 💡 Developer Experience
Use TypeScript for type safety, write comprehensive tests, and maintain clean, documented code.

### 🎨 User-Centric Design
Responsive layouts, accessibility, and intuitive interfaces should be at the core of every project.

What specific area would you like to explore?`
            }
        ],
        sources: mockSources,
        reasoning: mockReasoning,
        tools: mockTools
    }
];
const mockGenerativeResponses = [
    // Dashboard with stats + chart + table
    `Here's your comprehensive sales dashboard:

<<<UI:stats-grid:{"metrics":[{"label":"Total Revenue","value":"$124,589","change":23.5,"trend":"up"},{"label":"Active Users","value":"8,492","change":12.3,"trend":"up"},{"label":"Conversion Rate","value":"3.24%","change":-2.1,"trend":"down"},{"label":"Avg. Order Value","value":"$156","change":8.7,"trend":"up"}],"columns":2}>>>

<<<UI:chart:{"type":"line","title":"Revenue Trend (Last 6 Months)","data":[{"month":"Jul","revenue":85000,"orders":645},{"month":"Aug","revenue":92000,"orders":712},{"month":"Sep","revenue":88000,"orders":680},{"month":"Oct","revenue":105000,"orders":823},{"month":"Nov","revenue":118000,"orders":891},{"month":"Dec","revenue":124589,"orders":956}],"xAxisKey":"month","yAxisKeys":["revenue","orders"],"showLegend":true,"showGrid":true,"colors":["#8b5cf6","#06b6d4"]}>>>

<<<UI:table:{"title":"Top Products","columns":[{"key":"product","header":"Product"},{"key":"sales","header":"Sales"},{"key":"revenue","header":"Revenue"},{"key":"growth","header":"Growth","type":"badge"}],"rows":[{"product":"Premium Headphones","sales":"1,234","revenue":"$185,100","growth":"+23%"},{"product":"Wireless Mouse","sales":"2,891","revenue":"$86,730","growth":"+18%"},{"product":"Mechanical Keyboard","sales":"756","revenue":"$113,400","growth":"+45%"},{"product":"USB-C Hub","sales":"1,567","revenue":"$62,680","growth":"+12%"},{"product":"Laptop Stand","sales":"892","revenue":"$35,680","growth":"+8%"}],"searchable":true}>>>

The data shows strong growth across all metrics, with particularly impressive performance in Q4. Revenue is up 23.5% compared to last quarter!`,
    // Contact form
    `I'll create a contact form for you:

<<<UI:form:{"title":"Get In Touch","description":"Fill out the form below and we'll get back to you within 24 hours.","fields":[{"id":"name","name":"name","label":"Full Name","type":"text","placeholder":"John Doe","required":true},{"id":"email","name":"email","label":"Email Address","type":"email","placeholder":"john@example.com","required":true,"helperText":"We'll never share your email"},{"id":"subject","name":"subject","label":"Subject","type":"select","required":true,"options":[{"value":"general","label":"General Inquiry"},{"value":"support","label":"Technical Support"},{"value":"sales","label":"Sales Question"},{"value":"feedback","label":"Feedback"}]},{"id":"message","name":"message","label":"Message","type":"textarea","placeholder":"How can we help you?","required":true,"rows":5},{"id":"newsletter","name":"newsletter","label":"Subscribe to our newsletter","type":"checkbox"}],"submitText":"Send Message","cancelText":"Clear Form"}>>>

This form includes validation for required fields and email format. You can customize the styling and add backend integration as needed.`,
    // Analytics report
    `Here's your comprehensive analytics report:

<<<UI:report:{"title":"Q4 2025 Performance Report","subtitle":"Quarterly Business Review","sections":[{"id":"1","type":"heading","level":2,"content":"Executive Summary"},{"id":"2","type":"paragraph","content":"This quarter showed exceptional growth across all key performance indicators. Revenue increased 34% YoY, driven primarily by strong product launches and improved conversion rates."},{"id":"3","type":"stats-grid","data":{"metrics":[{"label":"Revenue","value":"$2.4M","change":34,"trend":"up"},{"label":"Customers","value":"12,450","change":28,"trend":"up"},{"label":"Retention","value":"94%","change":5,"trend":"up"}],"columns":3}},{"id":"4","type":"heading","level":2,"content":"Revenue Analysis"},{"id":"5","type":"chart","data":{"type":"bar","title":"Monthly Revenue Breakdown","data":[{"month":"Oct","revenue":780000},{"month":"Nov","revenue":820000},{"month":"Dec","revenue":800000}],"xAxisKey":"month","yAxisKeys":["revenue"]}},{"id":"6","type":"paragraph","content":"Revenue remained strong throughout the quarter with consistent month-over-month growth. December showed a slight dip due to holiday seasonality."},{"id":"7","type":"heading","level":2,"content":"Key Metrics"},{"id":"8","type":"table","data":{"columns":[{"key":"metric","header":"Metric"},{"key":"q4","header":"Q4 2025"},{"key":"q3","header":"Q3 2025"},{"key":"change","header":"Change"}],"rows":[{"metric":"Average Order Value","q4":"$193","q3":"$178","change":"+8.4%"},{"metric":"Customer Lifetime Value","q4":"$1,247","q3":"$1,089","change":"+14.5%"},{"metric":"Churn Rate","q4":"6%","q3":"8%","change":"-2.0%"}]}},{"id":"9","type":"divider"},{"id":"10","type":"heading","level":2,"content":"Recommendations"},{"id":"11","type":"paragraph","content":"1. Continue investing in customer retention programs\\n2. Expand product line in high-performing categories\\n3. Optimize pricing strategy for Q1 2026"}]}>>>

The report shows outstanding performance with strong revenue growth and customer acquisition. All key metrics trending positive!`,
    // Product pricing cards
    `Here are our pricing plans:

<<<UI:card:{"title":"Starter Plan","description":"Perfect for individuals and small projects","content":"Get started with essential features","price":"$9/month","features":["5 Projects","10 GB Storage","Email Support","Basic Analytics"],"badge":"Popular","variant":"bordered"}>>>

<<<UI:card:{"title":"Professional Plan","description":"For growing teams and businesses","content":"Everything in Starter, plus advanced features","price":"$29/month","features":["Unlimited Projects","100 GB Storage","Priority Support","Advanced Analytics","Custom Integrations","Team Collaboration"],"badge":"Best Value","variant":"elevated"}>>>

<<<UI:card:{"title":"Enterprise Plan","description":"For large organizations with custom needs","content":"Ultimate power and flexibility","price":"Custom","features":["Everything in Pro","Unlimited Storage","Dedicated Support","White Label","SLA Guarantee","Custom Development"],"badge":"Enterprise","variant":"default"}>>>

All plans include a 14-day free trial with no credit card required!`,
    // Timeline/roadmap
    `Here's our product roadmap for 2026:

<<<UI:timeline:{"title":"Product Roadmap","events":[{"id":"1","title":"Q1 2026: Mobile App Launch","date":"January 2026","description":"Release iOS and Android apps with offline support","status":"in-progress","color":"blue"},{"id":"2","title":"Q2 2026: AI Features","date":"April 2026","description":"Integrate advanced AI-powered recommendations and automation","status":"planned","color":"purple"},{"id":"3","title":"Q2 2026: API v2.0","date":"May 2026","description":"Launch completely redesigned API with GraphQL support","status":"planned","color":"green"},{"id":"4","title":"Q3 2026: Enterprise Suite","date":"August 2026","description":"Advanced security, SSO, and compliance features","status":"planned","color":"orange"},{"id":"5","title":"Q4 2026: Global Expansion","date":"October 2026","description":"Launch in 15 new countries with localization","status":"planned","color":"red"}],"orientation":"vertical"}>>>

We're excited about these upcoming features! Each release will include extensive beta testing with our community.`,
    // Feature comparison table
    `Here's a detailed comparison of our plans:

<<<UI:table:{"title":"Feature Comparison","columns":[{"key":"feature","header":"Feature"},{"key":"starter","header":"Starter"},{"key":"pro","header":"Professional"},{"key":"enterprise","header":"Enterprise"}],"rows":[{"feature":"Projects","starter":"5","pro":"Unlimited","enterprise":"Unlimited"},{"feature":"Storage","starter":"10 GB","pro":"100 GB","enterprise":"Unlimited"},{"feature":"Team Members","starter":"1","pro":"Up to 10","enterprise":"Unlimited"},{"feature":"API Access","starter":"❌","pro":"✅","enterprise":"✅"},{"feature":"Custom Domain","starter":"❌","pro":"✅","enterprise":"✅"},{"feature":"Priority Support","starter":"❌","pro":"✅","enterprise":"✅"},{"feature":"SLA","starter":"❌","pro":"❌","enterprise":"99.9%"},{"feature":"White Label","starter":"❌","pro":"❌","enterprise":"✅"}],"searchable":false}>>>

Choose the plan that best fits your needs. You can upgrade or downgrade at any time!`
];
const mockResponses = [
    "That's a great question! Modern web development has evolved significantly. The key is to focus on user experience while maintaining code quality and performance. Let me break this down for you with some practical examples.",
    "I'd be happy to help you understand this concept better. From my experience, the most important thing is to start with a solid foundation and build incrementally. Here's what I recommend based on current best practices.",
    "This is an interesting topic that comes up frequently in web development. The approach depends on your specific use case, but there are some universal principles we can apply. Let me explain the key considerations.",
    "Great choice of topic! This is something many developers struggle with initially. The good news is that once you understand the fundamentals, it becomes much clearer. Let's explore this together.",
    "Excellent question! There are several ways to approach this, and I'll walk you through the most effective ones. The key is understanding the tradeoffs between different solutions."
];
const suggestions = [
    "Show me a sales dashboard",
    "Create a contact form",
    "Generate a quarterly report",
    "Display pricing plans",
    "Show product roadmap",
    "Compare our features"
];
}),
];

//# sourceMappingURL=Desktop_STHASI-T3_STHASI_src_lib_33555105._.js.map