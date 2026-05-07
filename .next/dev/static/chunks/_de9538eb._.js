(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/lib/session.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PORTAL_ROLES",
    ()=>PORTAL_ROLES,
    "ROLE_REDIRECTS",
    ()=>ROLE_REDIRECTS,
    "SESSION_KEY",
    ()=>SESSION_KEY,
    "clearSession",
    ()=>clearSession,
    "getRedirectPath",
    ()=>getRedirectPath,
    "getSession",
    ()=>getSession,
    "setSession",
    ()=>setSession
]);
const SESSION_KEY = 'ef_session';
const ROLE_REDIRECTS = {
    Admin: '/dashboard',
    Owner: '/owner/dashboard',
    Tenant: '/tenant'
};
const PORTAL_ROLES = {
    admin: 'Admin',
    owner: 'Owner',
    tenant: 'Tenant'
};
function getSession() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    try {
        const raw = localStorage.getItem(SESSION_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch  {
        return null;
    }
}
function setSession(user) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}
function clearSession() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    localStorage.removeItem(SESSION_KEY);
    // Also clear legacy keys so old sessions don't linger
    localStorage.removeItem('user');
    localStorage.removeItem('owner');
}
function getRedirectPath(role) {
    return ROLE_REDIRECTS[role] || '/auth/login';
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/auth/google-callback/page.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>GoogleCallbackPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$auth$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next-auth/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/session.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
function GoogleCallbackContent() {
    _s();
    const { data: session, status } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$auth$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSession"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"])();
    const portal = searchParams.get('portal') || 'tenant';
    const redirectTo = searchParams.get('redirect') || null;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "GoogleCallbackContent.useEffect": ()=>{
            if (status === 'loading') return;
            if (status === 'unauthenticated') {
                router.replace('/auth/login');
                return;
            }
            if (session?.user) {
                async function finish() {
                    const u = session.user;
                    let role = u.dbRole ?? 'Tenant';
                    const PORTAL_ROLE = {
                        owner: 'Owner',
                        tenant: 'Tenant'
                    };
                    const isUserPortal = portal === 'user';
                    const STAFF_ROLES = [
                        'Admin',
                        'Owner',
                        'Tenant'
                    ];
                    if (isUserPortal && !u.isNewUser && STAFF_ROLES.includes(role)) {
                        /* Block staff-portal accounts from the public sign-in page */ const portalKey = role === 'Owner' ? 'owner' : role === 'Tenant' ? 'tenant' : 'admin';
                        const msg = encodeURIComponent(`You already have a ${role} account. Please sign in at the ${role} portal.`);
                        router.replace(`/auth/login?portal=${portalKey}&error=${msg}`);
                        return;
                    }
                    if (isUserPortal && u.isNewUser) {
                        /* New user from public /signin — must have User role, not Tenant (matching user-register rule) */ try {
                            const res = await fetch('/api/auth/update-google-role', {
                                method: 'POST',
                                headers: {
                                    'Content-Type': 'application/json'
                                },
                                body: JSON.stringify({
                                    email: u.email,
                                    portal: 'user'
                                })
                            });
                            if (res.ok) {
                                const updated = await res.json();
                                role = updated.role ?? role;
                            }
                        } catch  {}
                    }
                    if (!isUserPortal) {
                        const expectedRole = PORTAL_ROLE[portal] ?? 'Tenant';
                        if (u.isNewUser) {
                            /* Brand-new user — assign role matching the portal */ if (role !== expectedRole) {
                                try {
                                    const res = await fetch('/api/auth/update-google-role', {
                                        method: 'POST',
                                        headers: {
                                            'Content-Type': 'application/json'
                                        },
                                        body: JSON.stringify({
                                            email: u.email,
                                            portal
                                        })
                                    });
                                    if (res.ok) {
                                        const updated = await res.json();
                                        role = updated.role ?? role;
                                    }
                                } catch  {}
                            }
                        } else {
                            /* Existing staff-portal user — block wrong portal */ if (role !== expectedRole) {
                                const msg = encodeURIComponent(`This account is registered as ${role}. Please use the ${role} portal to sign in.`);
                                router.replace(`/auth/login?portal=${portal}&error=${msg}`);
                                return;
                            }
                        }
                    }
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setSession"])({
                        id: u.dbId,
                        email: u.email,
                        first_name: u.firstName || '',
                        last_name: u.lastName || '',
                        role,
                        is_active: true,
                        phone_number: null,
                        avatar: u.image ?? null
                    });
                    /* For the public user portal, honour the redirect param; otherwise use role-based redirect */ router.replace(isUserPortal ? redirectTo ?? '/properties' : __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$session$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ROLE_REDIRECTS"][role] ?? '/');
                }
                finish();
            }
        }
    }["GoogleCallbackContent.useEffect"], [
        session,
        status,
        router,
        portal
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen flex flex-col items-center justify-center gap-4 bg-gray-50 dark:bg-gray-950",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "h-10 w-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"
            }, void 0, false, {
                fileName: "[project]/app/auth/google-callback/page.jsx",
                lineNumber: 109,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-gray-500 dark:text-gray-400 text-sm",
                children: "Completing sign-in…"
            }, void 0, false, {
                fileName: "[project]/app/auth/google-callback/page.jsx",
                lineNumber: 110,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/auth/google-callback/page.jsx",
        lineNumber: 108,
        columnNumber: 5
    }, this);
}
_s(GoogleCallbackContent, "5g7KBvwOL80QwGB3ATytzKrWRGA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$auth$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSession"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"]
    ];
});
_c = GoogleCallbackContent;
function GoogleCallbackPage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
        fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "min-h-screen flex items-center justify-center",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "h-8 w-8 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"
            }, void 0, false, {
                fileName: "[project]/app/auth/google-callback/page.jsx",
                lineNumber: 119,
                columnNumber: 9
            }, void 0)
        }, void 0, false, {
            fileName: "[project]/app/auth/google-callback/page.jsx",
            lineNumber: 118,
            columnNumber: 7
        }, void 0),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(GoogleCallbackContent, {}, void 0, false, {
            fileName: "[project]/app/auth/google-callback/page.jsx",
            lineNumber: 122,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/auth/google-callback/page.jsx",
        lineNumber: 117,
        columnNumber: 5
    }, this);
}
_c1 = GoogleCallbackPage;
var _c, _c1;
__turbopack_context__.k.register(_c, "GoogleCallbackContent");
__turbopack_context__.k.register(_c1, "GoogleCallbackPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/node_modules/next/navigation.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {

module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/navigation.js [app-client] (ecmascript)");
}),
]);

//# sourceMappingURL=_de9538eb._.js.map