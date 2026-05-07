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
"[externals]/fs/promises [external] (fs/promises, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs/promises", () => require("fs/promises"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[project]/app/api/properties/route.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DELETE",
    ()=>DELETE,
    "GET",
    ()=>GET,
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/fs/promises [external] (fs/promises, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/path [external] (path, cjs)");
;
;
;
;
async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const page = parseInt(searchParams.get('page')) || 1;
        const limit = parseInt(searchParams.get('limit')) || 9;
        const offset = (page - 1) * limit;
        const ownerId = searchParams.get('owner_id');
        const buyerId = searchParams.get('buyer_id');
        const allStatuses = searchParams.get('all_statuses') === '1';
        const statusFilter = searchParams.get('status');
        const listingType = searchParams.get('listing_type');
        const showHistory = searchParams.get('history') === '1';
        // history=1 → soft-deleted records only (owner archive view)
        const where = showHistory ? {
            deleted_at: {
                not: null
            }
        } : {
            deleted_at: null
        };
        if (listingType) where.listing_type = listingType;
        if (buyerId) {
            where.buyer_id = parseInt(buyerId);
        } else if (ownerId) {
            where.owner_id = parseInt(ownerId);
        // Owner can see all their own properties regardless of status
        } else if (allStatuses || statusFilter) {
            if (statusFilter) where.status = statusFilter;
        // else no status filter — admin sees everything
        } else if (!showHistory) {
            // Public default: only show approved listings
            where.status = 'Available';
        }
        const [properties, totalRecords] = await Promise.all([
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].properties.findMany({
                where,
                skip: offset,
                take: limit,
                orderBy: {
                    created_at: 'desc'
                },
                include: {
                    property_types: true,
                    property_images: {
                        where: {
                            is_primary: true
                        }
                    },
                    users_properties_owner_idTousers: {
                        select: {
                            first_name: true,
                            last_name: true,
                            email: true
                        }
                    }
                }
            }),
            __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].properties.count({
                where
            })
        ]);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            data: properties,
            pagination: {
                totalRecords,
                totalPages: Math.ceil(totalRecords / limit),
                currentPage: page,
                pageSize: limit
            }
        }, {
            status: 200
        });
    } catch (error) {
        console.error('Failed to fetch properties:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Internal Server Error while fetching properties.'
        }, {
            status: 500
        });
    }
}
async function DELETE(request) {
    const secret = request.headers.get('x-admin-secret');
    if (!secret || secret !== process.env.ADMIN_SECRET) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Forbidden.'
        }, {
            status: 403
        });
    }
    try {
        await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].$transaction(async (tx)=>{
            const allProperties = await tx.properties.findMany({
                select: {
                    id: true
                }
            });
            const allPropertyIds = allProperties.map((p)=>p.id);
            if (allPropertyIds.length === 0) return;
            const leases = await tx.leases.findMany({
                where: {
                    property_id: {
                        in: allPropertyIds
                    }
                },
                select: {
                    id: true
                }
            });
            const leaseIds = leases.map((l)=>l.id);
            if (leaseIds.length > 0) {
                const payments = await tx.payments.findMany({
                    where: {
                        lease_id: {
                            in: leaseIds
                        }
                    },
                    select: {
                        id: true
                    }
                });
                const paymentIds = payments.map((p)=>p.id);
                if (paymentIds.length > 0) {
                    await tx.transactions.deleteMany({
                        where: {
                            payment_id: {
                                in: paymentIds
                            }
                        }
                    });
                    await tx.payments.deleteMany({
                        where: {
                            id: {
                                in: paymentIds
                            }
                        }
                    });
                }
                await tx.leases.deleteMany({
                    where: {
                        id: {
                            in: leaseIds
                        }
                    }
                });
            }
            await tx.properties.deleteMany({});
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            message: 'All properties deleted.'
        }, {
            status: 200
        });
    } catch (error) {
        console.error('Failed to delete all properties:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Internal Server Error.'
        }, {
            status: 500
        });
    }
}
async function POST(request) {
    try {
        const contentType = request.headers.get('content-type') || '';
        let owner_id, property_type_id, title, description, street_address, city, state, zip_code, base_price, status, amenity_ids, bedrooms, bathrooms, area_sqft, is_furnished, parking_spaces, listing_type, latitude, longitude;
        let imageUrls = [];
        if (contentType.includes('multipart/form-data')) {
            const formData = await request.formData();
            owner_id = formData.get('owner_id');
            property_type_id = formData.get('property_type_id');
            title = formData.get('title');
            description = formData.get('description');
            street_address = formData.get('street_address');
            city = formData.get('city');
            state = formData.get('state');
            zip_code = formData.get('zip_code');
            base_price = formData.get('base_price');
            status = formData.get('status');
            bedrooms = formData.get('bedrooms');
            bathrooms = formData.get('bathrooms');
            area_sqft = formData.get('area_sqft');
            is_furnished = formData.get('is_furnished');
            parking_spaces = formData.get('parking_spaces');
            listing_type = formData.get('listing_type');
            latitude = formData.get('latitude');
            longitude = formData.get('longitude');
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
                        imageUrls.push(`/uploads/${filename}`);
                    }
                }
            }
        } else {
            const body = await request.json();
            owner_id = body.owner_id;
            property_type_id = body.property_type_id;
            title = body.title;
            description = body.description;
            street_address = body.street_address;
            city = body.city;
            state = body.state;
            zip_code = body.zip_code;
            base_price = body.base_price;
            status = body.status;
            amenity_ids = body.amenity_ids;
            bedrooms = body.bedrooms;
            bathrooms = body.bathrooms;
            area_sqft = body.area_sqft;
            is_furnished = body.is_furnished;
            parking_spaces = body.parking_spaces;
            listing_type = body.listing_type;
            latitude = body.latitude;
            longitude = body.longitude;
            if (body.image_urls?.length) imageUrls = body.image_urls;
        }
        if (!owner_id || !property_type_id || !title || !street_address || !city || !base_price) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Missing required fields.'
            }, {
                status: 400
            });
        }
        const property = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].properties.create({
            data: {
                owner_id: parseInt(owner_id),
                property_type_id: parseInt(property_type_id),
                title,
                description: description || null,
                street_address,
                city,
                state: state || null,
                zip_code: zip_code || null,
                base_price: parseFloat(base_price),
                bedrooms: bedrooms ? parseInt(bedrooms) : null,
                bathrooms: bathrooms ? parseInt(bathrooms) : null,
                area_sqft: area_sqft ? parseFloat(area_sqft) : null,
                is_furnished: is_furnished != null ? is_furnished === '1' || is_furnished === true || is_furnished === 'true' : false,
                parking_spaces: parking_spaces ? parseInt(parking_spaces) : 0,
                status: status || 'Pending',
                listing_type: listing_type || 'For_Rent',
                latitude: latitude ? parseFloat(latitude) : null,
                longitude: longitude ? parseFloat(longitude) : null,
                property_images: imageUrls.length ? {
                    create: imageUrls.map((url, i)=>({
                            image_url: url,
                            is_primary: i === 0
                        }))
                } : undefined,
                property_amenities: amenity_ids?.length ? {
                    create: amenity_ids.map((id)=>({
                            amenity_id: parseInt(id)
                        }))
                } : undefined
            },
            include: {
                property_types: true,
                property_images: true,
                users_properties_owner_idTousers: {
                    select: {
                        first_name: true,
                        last_name: true
                    }
                }
            }
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(property, {
            status: 201
        });
    } catch (error) {
        console.error('Failed to create property:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Internal Server Error.'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__ab76d31c._.js.map