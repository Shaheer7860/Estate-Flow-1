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
"[externals]/events [external] (events, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("events", () => require("events"));

module.exports = mod;
}),
"[externals]/net [external] (net, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("net", () => require("net"));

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
"[externals]/stream [external] (stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),
"[externals]/zlib [external] (zlib, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
}),
"[externals]/tls [external] (tls, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("tls", () => require("tls"));

module.exports = mod;
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/os [external] (os, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("os", () => require("os"));

module.exports = mod;
}),
"[externals]/fs [external] (fs, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),
"[project]/lib/prisma.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "prisma",
    ()=>prisma
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$prisma$2f$client$29$__ = __turbopack_context__.i("[externals]/@prisma/client [external] (@prisma/client, cjs, [project]/node_modules/@prisma/client)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$adapter$2d$mariadb$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@prisma/adapter-mariadb/dist/index.mjs [app-route] (ecmascript)");
;
;
const globalForPrisma = /*TURBOPACK member replacement*/ __turbopack_context__.g;
if (!globalForPrisma.prisma) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) throw new Error('DATABASE_URL environment variable is required');
    const url = new URL(connectionString);
    const adapter = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$adapter$2d$mariadb$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["PrismaMariaDb"]({
        host: url.hostname,
        user: url.username,
        password: url.password,
        database: url.pathname.slice(1),
        port: url.port ? parseInt(url.port) : 3306,
        connectionLimit: 10,
        allowPublicKeyRetrieval: true
    });
    globalForPrisma.prisma = new __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$prisma$2f$client$29$__["PrismaClient"]({
        adapter,
        log: ("TURBOPACK compile-time truthy", 1) ? [
            'warn',
            'error'
        ] : "TURBOPACK unreachable"
    });
}
const prisma = globalForPrisma.prisma;
const __TURBOPACK__default__export__ = prisma;
}),
"[project]/app/api/users/[id]/route.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DELETE",
    ()=>DELETE,
    "GET",
    ()=>GET,
    "PATCH",
    ()=>PATCH
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.js [app-route] (ecmascript)");
;
;
async function DELETE(request, { params }) {
    try {
        const { id } = await params;
        const userId = parseInt(id);
        const user = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].users.findUnique({
            where: {
                id: userId
            },
            include: {
                roles: {
                    select: {
                        name: true
                    }
                }
            }
        });
        if (!user) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'User not found.'
            }, {
                status: 404
            });
        }
        if (user.roles?.name === 'Admin') {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Cannot delete an Admin account.'
            }, {
                status: 403
            });
        }
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].$transaction(async (tx)=>{
            // ── 1. Properties owned by this user ──────────────────────────────
            const ownedProps = await tx.properties.findMany({
                where: {
                    owner_id: userId
                },
                select: {
                    id: true
                }
            });
            const ownedPropIds = ownedProps.map((p)=>p.id);
            if (ownedPropIds.length > 0) {
                // Leases on owned properties → payments → transactions
                const propLeases = await tx.leases.findMany({
                    where: {
                        property_id: {
                            in: ownedPropIds
                        }
                    },
                    select: {
                        id: true
                    }
                });
                const propLeaseIds = propLeases.map((l)=>l.id);
                if (propLeaseIds.length > 0) {
                    const propLeasePayments = await tx.payments.findMany({
                        where: {
                            lease_id: {
                                in: propLeaseIds
                            }
                        },
                        select: {
                            id: true
                        }
                    });
                    const propLeasePaymentIds = propLeasePayments.map((p)=>p.id);
                    if (propLeasePaymentIds.length > 0) {
                        await tx.transactions.deleteMany({
                            where: {
                                payment_id: {
                                    in: propLeasePaymentIds
                                }
                            }
                        });
                        await tx.payments.deleteMany({
                            where: {
                                id: {
                                    in: propLeasePaymentIds
                                }
                            }
                        });
                    }
                    await tx.leases.deleteMany({
                        where: {
                            id: {
                                in: propLeaseIds
                            }
                        }
                    });
                }
                // Delete owned properties (DB cascades: enquiries, maintenance_requests,
                // property_amenities, property_images, reviews,
                // property_offers → offer_messages, property_messages)
                await tx.properties.deleteMany({
                    where: {
                        id: {
                            in: ownedPropIds
                        }
                    }
                });
            }
            // ── 2. Nullify manager_id where user was property manager ──────────
            await tx.properties.updateMany({
                where: {
                    manager_id: userId
                },
                data: {
                    manager_id: null
                }
            });
            // ── 3. Leases where user is tenant ────────────────────────────────
            const tenantLeases = await tx.leases.findMany({
                where: {
                    tenant_id: userId
                },
                select: {
                    id: true
                }
            });
            const tenantLeaseIds = tenantLeases.map((l)=>l.id);
            if (tenantLeaseIds.length > 0) {
                const tenantPayments = await tx.payments.findMany({
                    where: {
                        lease_id: {
                            in: tenantLeaseIds
                        }
                    },
                    select: {
                        id: true
                    }
                });
                const tenantPaymentIds = tenantPayments.map((p)=>p.id);
                if (tenantPaymentIds.length > 0) {
                    await tx.transactions.deleteMany({
                        where: {
                            payment_id: {
                                in: tenantPaymentIds
                            }
                        }
                    });
                    await tx.payments.deleteMany({
                        where: {
                            id: {
                                in: tenantPaymentIds
                            }
                        }
                    });
                }
                await tx.leases.deleteMany({
                    where: {
                        id: {
                            in: tenantLeaseIds
                        }
                    }
                });
            }
            // ── 4. Remaining payments (payer_id) ──────────────────────────────
            const userPayments = await tx.payments.findMany({
                where: {
                    payer_id: userId
                },
                select: {
                    id: true
                }
            });
            const userPaymentIds = userPayments.map((p)=>p.id);
            if (userPaymentIds.length > 0) {
                await tx.transactions.deleteMany({
                    where: {
                        payment_id: {
                            in: userPaymentIds
                        }
                    }
                });
                await tx.payments.deleteMany({
                    where: {
                        id: {
                            in: userPaymentIds
                        }
                    }
                });
            }
            // ── 5. Enquiries as prospect on other properties ───────────────────
            await tx.enquiries.deleteMany({
                where: {
                    prospect_id: userId
                }
            });
            // ── 6. Property offers as buyer (nullify buyer_id, buyer_id is nullable) ─
            await tx.property_offers.updateMany({
                where: {
                    buyer_id: userId
                },
                data: {
                    buyer_id: null
                }
            });
            // ── 7. Nullify audit_logs user_id ─────────────────────────────────
            await tx.audit_logs.updateMany({
                where: {
                    user_id: userId
                },
                data: {
                    user_id: null
                }
            });
            // ── 8. Hard-delete the user ────────────────────────────────────────
            // DB cascades remaining: maintenance_requests (tenant), payment_methods,
            // reviews, offer_messages (sender), property_messages (sender)
            await tx.users.delete({
                where: {
                    id: userId
                }
            });
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            message: 'User and all related data deleted.'
        }, {
            status: 200
        });
    } catch (error) {
        console.error('[DELETE /api/users/[id]]', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Internal Server Error.'
        }, {
            status: 500
        });
    }
}
async function PATCH(request, { params }) {
    try {
        const { id } = await params;
        const body = await request.json();
        const { role_id, is_active } = body;
        const data = {};
        if (role_id !== undefined) data.role_id = parseInt(role_id);
        if (is_active !== undefined) data.is_active = Boolean(is_active);
        data.updated_at = new Date();
        const user = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].users.update({
            where: {
                id: parseInt(id)
            },
            data,
            include: {
                roles: true
            }
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(user, {
            status: 200
        });
    } catch (error) {
        console.error('Failed to update user:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Internal Server Error.'
        }, {
            status: 500
        });
    }
}
async function GET(request, { params }) {
    try {
        const { id } = await params;
        const user = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].users.findUnique({
            where: {
                id: parseInt(id)
            },
            include: {
                roles: true
            }
        });
        if (!user) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'User not found.'
            }, {
                status: 404
            });
        }
        const { password_hash, ...safeUser } = user;
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(safeUser, {
            status: 200
        });
    } catch (error) {
        console.error('Failed to fetch user:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Internal Server Error.'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__91e1aea1._.js.map