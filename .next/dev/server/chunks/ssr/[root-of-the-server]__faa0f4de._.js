module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/lib/i18n/en.json (json)", ((__turbopack_context__) => {

__turbopack_context__.v({"nav":{"properties":"Properties","admin":"Admin","owner":"Owner","agent":"Agent","portals":"Portals"},"hero":{"title":"Find Your Perfect Property","subtitle":"Discover homes, apartments, and commercial spaces managed by trusted professionals.","search_placeholder":"Search by city, state, or ZIP code...","cta":"Browse Properties"},"properties":{"title":"Properties","showing":"Showing","of":"of","properties_label":"properties","no_results":"No properties found","no_results_desc":"We couldn't find any properties matching your search criteria. Try adjusting your filters.","clear_filters":"Clear Filters","any_beds":"Any Beds","furnished":"Furnished","unfurnished":"Unfurnished","furnished_q":"Furnished?","all_types":"All Types","newest_first":"Newest First","price_low_high":"Price: Low to High","price_high_low":"Price: High to Low","search":"Search","previous":"Previous","next":"Next"},"property_card":{"beds":"Beds","bed":"Bed","baths":"Baths","bath":"Bath"},"auth":{"email":"Email Address","password":"Password","sign_in":"Sign In","signing_in":"Signing in...","demo_credentials":"Demo Credentials"},"dashboard":{"financials":"Financials","financials_desc":"Manage rent payments, expenses, and financial reporting.","trial_balance":"Trial Balance","payments":"Payments","audit_log":"System Audit Log","audit_log_desc":"Track all system actions, changes, and user activity."},"common":{"loading":"Loading...","error":"Error","save":"Save","cancel":"Cancel","delete":"Delete","edit":"Edit","back":"Back","submit":"Submit","export":"Export","refresh":"Refresh","status":"Status","actions":"Actions"}});}),
"[project]/lib/i18n/de.json (json)", ((__turbopack_context__) => {

__turbopack_context__.v({"nav":{"properties":"Immobilien","admin":"Verwaltung","owner":"Eigentümer","agent":"Makler","portals":"Portale"},"hero":{"title":"Finden Sie Ihre perfekte Immobilie","subtitle":"Entdecken Sie Häuser, Wohnungen und Gewerberäume, verwaltet von vertrauenswürdigen Fachleuten.","search_placeholder":"Suche nach Stadt, Bundesland oder PLZ...","cta":"Immobilien durchsuchen"},"properties":{"title":"Immobilien","showing":"Zeige","of":"von","properties_label":"Immobilien","no_results":"Keine Immobilien gefunden","no_results_desc":"Es wurden keine Immobilien gefunden, die Ihren Suchkriterien entsprechen. Versuchen Sie, Ihre Filter anzupassen.","clear_filters":"Filter löschen","any_beds":"Beliebige Betten","furnished":"Möbliert","unfurnished":"Unmöbliert","furnished_q":"Möbliert?","all_types":"Alle Typen","newest_first":"Neueste zuerst","price_low_high":"Preis: Aufsteigend","price_high_low":"Preis: Absteigend","search":"Suchen","previous":"Zurück","next":"Weiter"},"property_card":{"beds":"Betten","bed":"Bett","baths":"Bäder","bath":"Bad"},"auth":{"email":"E-Mail-Adresse","password":"Passwort","sign_in":"Anmelden","signing_in":"Anmeldung...","demo_credentials":"Demo-Anmeldedaten"},"dashboard":{"financials":"Finanzen","financials_desc":"Mietzahlungen, Ausgaben und Finanzberichte verwalten.","trial_balance":"Saldenbilanz","payments":"Zahlungen","audit_log":"System-Prüfprotokoll","audit_log_desc":"Alle Systemaktionen, Änderungen und Benutzeraktivitäten verfolgen."},"common":{"loading":"Laden...","error":"Fehler","save":"Speichern","cancel":"Abbrechen","delete":"Löschen","edit":"Bearbeiten","back":"Zurück","submit":"Absenden","export":"Exportieren","refresh":"Aktualisieren","status":"Status","actions":"Aktionen"}});}),
"[project]/lib/i18n/index.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "I18nProvider",
    ()=>I18nProvider,
    "useI18n",
    ()=>useI18n
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$i18n$2f$en$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/lib/i18n/en.json (json)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$i18n$2f$de$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/lib/i18n/de.json (json)");
'use client';
;
;
;
;
const dictionaries = {
    en: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$i18n$2f$en$2e$json__$28$json$29$__["default"],
    de: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$i18n$2f$de$2e$json__$28$json$29$__["default"]
};
const SUPPORTED_LOCALES = [
    'en',
    'de'
];
const DEFAULT_LOCALE = 'en';
const I18nContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])({
    locale: DEFAULT_LOCALE,
    t: (key)=>key,
    setLocale: ()=>{},
    locales: SUPPORTED_LOCALES
});
/**
 * Resolve a dot-separated key from a dictionary.
 *   t('nav.properties') => dictionaries[locale].nav.properties
 */ function resolve(dict, key) {
    return key.split('.').reduce((obj, k)=>obj?.[k], dict) ?? key;
}
function I18nProvider({ children }) {
    const [locale, setLocaleState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(DEFAULT_LOCALE);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const stored = localStorage.getItem('locale');
        if (stored && SUPPORTED_LOCALES.includes(stored)) setLocaleState(stored);
    }, []);
    const setLocale = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((loc)=>{
        if (!SUPPORTED_LOCALES.includes(loc)) return;
        setLocaleState(loc);
        localStorage.setItem('locale', loc);
    }, []);
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((key)=>resolve(dictionaries[locale] || dictionaries.en, key), [
        locale
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(I18nContext.Provider, {
        value: {
            locale,
            t,
            setLocale,
            locales: SUPPORTED_LOCALES
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/lib/i18n/index.js",
        lineNumber: 43,
        columnNumber: 5
    }, this);
}
function useI18n() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(I18nContext);
}
}),
"[project]/components/Providers.jsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Providers
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$i18n$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/i18n/index.js [app-ssr] (ecmascript)");
'use client';
;
;
function Providers({ children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$i18n$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["I18nProvider"], {
        children: children
    }, void 0, false, {
        fileName: "[project]/components/Providers.jsx",
        lineNumber: 6,
        columnNumber: 10
    }, this);
}
}),
"[project]/components/ScrollProgress.jsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ScrollProgress
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
'use client';
;
;
function ScrollProgress() {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const el = document.getElementById('scroll-progress');
        if (!el) return;
        function onScroll() {
            const scrolled = window.scrollY;
            const total = document.documentElement.scrollHeight - window.innerHeight;
            el.style.width = total > 0 ? `${scrolled / total * 100}%` : '0%';
        }
        window.addEventListener('scroll', onScroll, {
            passive: true
        });
        return ()=>window.removeEventListener('scroll', onScroll);
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        id: "scroll-progress",
        style: {
            width: '0%'
        }
    }, void 0, false, {
        fileName: "[project]/components/ScrollProgress.jsx",
        lineNumber: 16,
        columnNumber: 10
    }, this);
}
}),
"[project]/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    else {
        if ("TURBOPACK compile-time truthy", 1) {
            if ("TURBOPACK compile-time truthy", 1) {
                module.exports = __turbopack_context__.r("[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)");
            } else //TURBOPACK unreachable
            ;
        } else //TURBOPACK unreachable
        ;
    }
} //# sourceMappingURL=module.compiled.js.map
}),
"[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)").vendored['react-ssr'].ReactJsxDevRuntime; //# sourceMappingURL=react-jsx-dev-runtime.js.map
}),
"[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)").vendored['react-ssr'].React; //# sourceMappingURL=react.js.map
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__faa0f4de._.js.map