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
"[project]/lib/audit.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getIp",
    ()=>getIp,
    "writeAuditLog",
    ()=>writeAuditLog
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.js [app-route] (ecmascript)");
;
async function writeAuditLog({ userId = null, action, entityType, entityId = 0, oldValues = null, newValues = null, ipAddress = null } = {}) {
    try {
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].audit_logs.create({
            data: {
                user_id: userId ? parseInt(userId) : null,
                action: String(action).slice(0, 50),
                entity_type: String(entityType).slice(0, 50),
                entity_id: parseInt(entityId) || 0,
                old_values: oldValues ?? undefined,
                new_values: newValues ?? undefined,
                ip_address: ipAddress ? String(ipAddress).slice(0, 45) : null
            }
        });
    } catch (err) {
        console.error('[audit] Failed to write audit log:', err.message);
    }
}
function getIp(request) {
    return request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || request.headers.get('x-real-ip') || null;
}
}),
"[externals]/fs/promises [external] (fs/promises, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs/promises", () => require("fs/promises"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[project]/app/api/properties/[id]/route.js [app-route] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audit$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/audit.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/fs/promises [external] (fs/promises, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/path [external] (path, cjs)");
;
;
;
;
;
async function GET(request, { params }) {
    try {
        const { id } = await params;
        const property = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].properties.findUnique({
            where: {
                id: parseInt(id),
                deleted_at: null
            },
            include: {
                property_types: true,
                property_images: true,
                users_properties_owner_idTousers: {
                    select: {
                        first_name: true,
                        last_name: true,
                        email: true,
                        phone_number: true
                    }
                },
                property_amenities: {
                    include: {
                        amenities: true
                    }
                }
            }
        });
        if (!property) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Property not found'
            }, {
                status: 404
            });
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(property, {
            status: 200
        });
    } catch (error) {
        console.error(`Failed to fetch property details:`, error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Internal Server Error while fetching property details.'
        }, {
            status: 500
        });
    }
}
async function PATCH(request, { params }) {
    try {
        const { id } = await params;
        const propertyId = parseInt(id);
        const contentType = request.headers.get('content-type') || '';
        let title, description, street_address, city, state, zip_code, base_price, status, listing_type, property_type_id, manager_id, latitude, longitude, image_urls, amenity_ids, keep_image_ids, newImageUrls = [];
        if (contentType.includes('multipart/form-data')) {
            const formData = await request.formData();
            title = formData.get('title') || undefined;
            description = formData.get('description') || undefined;
            street_address = formData.get('street_address') || undefined;
            city = formData.get('city') || undefined;
            state = formData.get('state') || undefined;
            zip_code = formData.get('zip_code') || undefined;
            base_price = formData.get('base_price') || undefined;
            status = formData.get('status') || undefined;
            listing_type = formData.get('listing_type') || undefined;
            property_type_id = formData.get('property_type_id') || undefined;
            manager_id = formData.get('manager_id') || undefined;
            latitude = formData.get('latitude') || undefined;
            longitude = formData.get('longitude') || undefined;
            const keepRaw = formData.get('keep_image_ids');
            keep_image_ids = keepRaw ? JSON.parse(keepRaw) : null;
            const images = formData.getAll('images');
            if (images && images.length > 0) {
                const uploadsDir = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(process.cwd(), 'public', 'uploads');
                await (0, __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["mkdir"])(uploadsDir, {
                    recursive: true
                });
                for (const image of images){
                    if (image instanceof File && image.size > 0) {
                        const ext = image.name.split('.').pop().toLowerCase();
                        const filename = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
                        const buffer = Buffer.from(await image.arrayBuffer());
                        await (0, __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["writeFile"])(__TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(uploadsDir, filename), buffer);
                        newImageUrls.push(`/uploads/${filename}`);
                    }
                }
            }
        } else {
            const body = await request.json();
            title = body.title;
            description = body.description;
            street_address = body.street_address;
            city = body.city;
            state = body.state;
            zip_code = body.zip_code;
            base_price = body.base_price;
            status = body.status;
            listing_type = body.listing_type;
            property_type_id = body.property_type_id;
            manager_id = body.manager_id;
            latitude = body.latitude;
            longitude = body.longitude;
            image_urls = body.image_urls;
            amenity_ids = body.amenity_ids;
        }
        const data = {
            updated_at: new Date()
        };
        if (title !== undefined) data.title = title;
        if (description !== undefined) data.description = description;
        if (street_address !== undefined) data.street_address = street_address;
        if (city !== undefined) data.city = city;
        if (state !== undefined) data.state = state;
        if (zip_code !== undefined) data.zip_code = zip_code;
        if (base_price !== undefined) data.base_price = parseFloat(base_price);
        if (status !== undefined) data.status = status;
        if (listing_type !== undefined) data.listing_type = listing_type;
        if (property_type_id !== undefined) data.property_type_id = parseInt(property_type_id);
        if (manager_id !== undefined) data.manager_id = manager_id ? parseInt(manager_id) : null;
        if (latitude !== undefined) data.latitude = latitude ? parseFloat(latitude) : null;
        if (longitude !== undefined) data.longitude = longitude ? parseFloat(longitude) : null;
        if (amenity_ids !== undefined) {
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].property_amenities.deleteMany({
                where: {
                    property_id: propertyId
                }
            });
            data.property_amenities = {
                create: amenity_ids.map((aid)=>({
                        amenity_id: parseInt(aid)
                    }))
            };
        }
        if (contentType.includes('multipart/form-data')) {
            if (keep_image_ids !== null) {
                await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].property_images.deleteMany({
                    where: {
                        property_id: propertyId,
                        id: {
                            notIn: keep_image_ids
                        }
                    }
                });
            }
            if (newImageUrls.length > 0) {
                const remaining = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].property_images.count({
                    where: {
                        property_id: propertyId
                    }
                });
                await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].property_images.createMany({
                    data: newImageUrls.map((url, i)=>({
                            property_id: propertyId,
                            image_url: url,
                            is_primary: remaining === 0 && i === 0
                        }))
                });
                if (keep_image_ids !== null && keep_image_ids.length === 0) {
                    const first = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].property_images.findFirst({
                        where: {
                            property_id: propertyId
                        }
                    });
                    if (first) await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].property_images.update({
                        where: {
                            id: first.id
                        },
                        data: {
                            is_primary: true
                        }
                    });
                }
            }
        } else if (image_urls !== undefined) {
            await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].property_images.deleteMany({
                where: {
                    property_id: propertyId
                }
            });
            data.property_images = {
                create: image_urls.map((url, i)=>({
                        image_url: url,
                        is_primary: i === 0
                    }))
            };
        }
        const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].properties.findUnique({
            where: {
                id: propertyId
            },
            select: {
                status: true,
                title: true
            }
        });
        const property = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].properties.update({
            where: {
                id: propertyId
            },
            data,
            include: {
                property_types: true,
                property_images: true,
                property_amenities: {
                    include: {
                        amenities: true
                    }
                }
            }
        });
        const action = status === 'Available' ? 'PROPERTY_APPROVED' : status === 'Rejected' ? 'PROPERTY_REJECTED' : 'PROPERTY_UPDATED';
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audit$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["writeAuditLog"])({
            action,
            entityType: 'properties',
            entityId: propertyId,
            oldValues: existing ? {
                status: existing.status
            } : null,
            newValues: {
                status: property.status,
                title: property.title
            },
            ipAddress: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audit$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getIp"])(request)
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(property, {
            status: 200
        });
    } catch (error) {
        console.error('Failed to update property:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Internal Server Error.'
        }, {
            status: 500
        });
    }
}
async function DELETE(request, { params }) {
    try {
        const { id } = await params;
        const propertyId = parseInt(id);
        const property = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].properties.findUnique({
            where: {
                id: propertyId
            },
            select: {
                id: true,
                title: true
            }
        });
        if (!property) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Property not found.'
            }, {
                status: 404
            });
        }
        // 1. Block deletion if an active lease exists
        const activeLease = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].leases.findFirst({
            where: {
                property_id: propertyId,
                status: 'Active'
            },
            select: {
                id: true,
                end_date: true
            }
        });
        if (activeLease) {
            const endDate = new Date(activeLease.end_date).toLocaleDateString('en-PK', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
            });
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: `This property has an active lease ending on ${endDate}. The contract must expire or be mutually terminated before the property can be removed.`
            }, {
                status: 400
            });
        }
        // 2. Soft-delete — preserves all historical records
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].properties.update({
            where: {
                id: propertyId
            },
            data: {
                deleted_at: new Date()
            }
        });
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audit$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["writeAuditLog"])({
            action: 'PROPERTY_DELETED',
            entityType: 'properties',
            entityId: propertyId,
            newValues: {
                title: property.title
            },
            ipAddress: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$audit$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getIp"])(request)
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            message: 'Property deleted.'
        }, {
            status: 200
        });
    } catch (error) {
        console.error('Failed to delete property:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Internal Server Error.'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__da622124._.js.map