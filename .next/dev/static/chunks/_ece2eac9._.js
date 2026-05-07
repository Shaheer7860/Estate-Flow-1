(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/lib/i18n/en.json (json)", ((__turbopack_context__) => {

__turbopack_context__.v({"nav":{"properties":"Properties","admin":"Admin","owner":"Owner","agent":"Agent","portals":"Portals"},"hero":{"title":"Find Your Perfect Property","subtitle":"Discover homes, apartments, and commercial spaces managed by trusted professionals.","search_placeholder":"Search by city, state, or ZIP code...","cta":"Browse Properties"},"properties":{"title":"Properties","showing":"Showing","of":"of","properties_label":"properties","no_results":"No properties found","no_results_desc":"We couldn't find any properties matching your search criteria. Try adjusting your filters.","clear_filters":"Clear Filters","any_beds":"Any Beds","furnished":"Furnished","unfurnished":"Unfurnished","furnished_q":"Furnished?","all_types":"All Types","newest_first":"Newest First","price_low_high":"Price: Low to High","price_high_low":"Price: High to Low","search":"Search","previous":"Previous","next":"Next"},"property_card":{"beds":"Beds","bed":"Bed","baths":"Baths","bath":"Bath"},"auth":{"email":"Email Address","password":"Password","sign_in":"Sign In","signing_in":"Signing in...","demo_credentials":"Demo Credentials"},"dashboard":{"financials":"Financials","financials_desc":"Manage rent payments, expenses, and financial reporting.","trial_balance":"Trial Balance","payments":"Payments","audit_log":"System Audit Log","audit_log_desc":"Track all system actions, changes, and user activity."},"common":{"loading":"Loading...","error":"Error","save":"Save","cancel":"Cancel","delete":"Delete","edit":"Edit","back":"Back","submit":"Submit","export":"Export","refresh":"Refresh","status":"Status","actions":"Actions"}});}),
"[project]/lib/i18n/de.json (json)", ((__turbopack_context__) => {

__turbopack_context__.v({"nav":{"properties":"Immobilien","admin":"Verwaltung","owner":"Eigentümer","agent":"Makler","portals":"Portale"},"hero":{"title":"Finden Sie Ihre perfekte Immobilie","subtitle":"Entdecken Sie Häuser, Wohnungen und Gewerberäume, verwaltet von vertrauenswürdigen Fachleuten.","search_placeholder":"Suche nach Stadt, Bundesland oder PLZ...","cta":"Immobilien durchsuchen"},"properties":{"title":"Immobilien","showing":"Zeige","of":"von","properties_label":"Immobilien","no_results":"Keine Immobilien gefunden","no_results_desc":"Es wurden keine Immobilien gefunden, die Ihren Suchkriterien entsprechen. Versuchen Sie, Ihre Filter anzupassen.","clear_filters":"Filter löschen","any_beds":"Beliebige Betten","furnished":"Möbliert","unfurnished":"Unmöbliert","furnished_q":"Möbliert?","all_types":"Alle Typen","newest_first":"Neueste zuerst","price_low_high":"Preis: Aufsteigend","price_high_low":"Preis: Absteigend","search":"Suchen","previous":"Zurück","next":"Weiter"},"property_card":{"beds":"Betten","bed":"Bett","baths":"Bäder","bath":"Bad"},"auth":{"email":"E-Mail-Adresse","password":"Passwort","sign_in":"Anmelden","signing_in":"Anmeldung...","demo_credentials":"Demo-Anmeldedaten"},"dashboard":{"financials":"Finanzen","financials_desc":"Mietzahlungen, Ausgaben und Finanzberichte verwalten.","trial_balance":"Saldenbilanz","payments":"Zahlungen","audit_log":"System-Prüfprotokoll","audit_log_desc":"Alle Systemaktionen, Änderungen und Benutzeraktivitäten verfolgen."},"common":{"loading":"Laden...","error":"Fehler","save":"Speichern","cancel":"Abbrechen","delete":"Löschen","edit":"Bearbeiten","back":"Zurück","submit":"Absenden","export":"Exportieren","refresh":"Aktualisieren","status":"Status","actions":"Aktionen"}});}),
"[project]/lib/i18n/index.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "I18nProvider",
    ()=>I18nProvider,
    "useI18n",
    ()=>useI18n
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$i18n$2f$en$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/lib/i18n/en.json (json)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$i18n$2f$de$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/lib/i18n/de.json (json)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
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
const I18nContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])({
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
    _s();
    const [locale, setLocaleState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(DEFAULT_LOCALE);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "I18nProvider.useEffect": ()=>{
            const stored = localStorage.getItem('locale');
            if (stored && SUPPORTED_LOCALES.includes(stored)) setLocaleState(stored);
        }
    }["I18nProvider.useEffect"], []);
    const setLocale = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "I18nProvider.useCallback[setLocale]": (loc)=>{
            if (!SUPPORTED_LOCALES.includes(loc)) return;
            setLocaleState(loc);
            localStorage.setItem('locale', loc);
        }
    }["I18nProvider.useCallback[setLocale]"], []);
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "I18nProvider.useCallback[t]": (key)=>resolve(dictionaries[locale] || dictionaries.en, key)
    }["I18nProvider.useCallback[t]"], [
        locale
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(I18nContext.Provider, {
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
_s(I18nProvider, "k9fsRXBDECNE3z95xu7SIRZ7Jv4=");
_c = I18nProvider;
function useI18n() {
    _s1();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(I18nContext);
}
_s1(useI18n, "gDsCjeeItUuvgOWf1v4qoK9RF6k=");
var _c;
__turbopack_context__.k.register(_c, "I18nProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/Providers.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Providers
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$i18n$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/i18n/index.js [app-client] (ecmascript)");
'use client';
;
;
function Providers({ children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$i18n$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["I18nProvider"], {
        children: children
    }, void 0, false, {
        fileName: "[project]/components/Providers.jsx",
        lineNumber: 6,
        columnNumber: 10
    }, this);
}
_c = Providers;
var _c;
__turbopack_context__.k.register(_c, "Providers");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_ece2eac9._.js.map