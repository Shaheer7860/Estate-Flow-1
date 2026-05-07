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
"[project]/lib/ledger.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "postMaintenanceExpense",
    ()=>postMaintenanceExpense,
    "postRentCollection",
    ()=>postRentCollection,
    "postSecurityDeposit",
    ()=>postSecurityDeposit
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.js [app-route] (ecmascript)");
;
/**
 * Resolve a ledger account by its code. Returns null if not found.
 */ async function getAccount(code) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].ledger_accounts.findUnique({
        where: {
            code
        }
    });
}
/**
 * Post a double-entry ledger journal entry.
 */ async function postEntry({ entry_date, description, debit_code, credit_code, amount, reference_type, reference_id }) {
    const [debit, credit] = await Promise.all([
        getAccount(debit_code),
        getAccount(credit_code)
    ]);
    if (!debit || !credit) return null;
    return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].ledger_entries.create({
        data: {
            entry_date: new Date(entry_date),
            description,
            debit_account_id: debit.id,
            credit_account_id: credit.id,
            amount: parseFloat(amount),
            reference_type: reference_type || null,
            reference_id: reference_id ? parseInt(reference_id) : null
        }
    });
}
async function postRentCollection({ payment_id, amount, payment_date, description }) {
    return postEntry({
        entry_date: payment_date || new Date(),
        description: description || `Rent collected — payment #${payment_id}`,
        debit_code: '1001',
        credit_code: '4001',
        amount,
        reference_type: 'payment',
        reference_id: payment_id
    });
}
async function postMaintenanceExpense({ request_id, amount, expense_date, description }) {
    return postEntry({
        entry_date: expense_date || new Date(),
        description: description || `Maintenance expense — request #${request_id}`,
        debit_code: '5001',
        credit_code: '1001',
        amount,
        reference_type: 'maintenance',
        reference_id: request_id
    });
}
async function postSecurityDeposit({ lease_id, amount, date, description }) {
    return postEntry({
        entry_date: date || new Date(),
        description: description || `Security deposit received — lease #${lease_id}`,
        debit_code: '1001',
        credit_code: '2001',
        amount,
        reference_type: 'lease',
        reference_id: lease_id
    });
}
}),
"[externals]/url [external] (url, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("url", () => require("url"));

module.exports = mod;
}),
"[externals]/util [external] (util, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("util", () => require("util"));

module.exports = mod;
}),
"[externals]/http [external] (http, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("http", () => require("http"));

module.exports = mod;
}),
"[externals]/https [external] (https, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("https", () => require("https"));

module.exports = mod;
}),
"[externals]/dns [external] (dns, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("dns", () => require("dns"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[externals]/child_process [external] (child_process, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("child_process", () => require("child_process"));

module.exports = mod;
}),
"[project]/lib/email.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "sendContractEmail",
    ()=>sendContractEmail,
    "sendLeaseAgreementEmail",
    ()=>sendLeaseAgreementEmail,
    "sendOwnerPaymentApprovalEmail",
    ()=>sendOwnerPaymentApprovalEmail,
    "sendPaymentConfirmationEmail",
    ()=>sendPaymentConfirmationEmail,
    "sendPaymentInvoiceEmail",
    ()=>sendPaymentInvoiceEmail
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$nodemailer$2f$lib$2f$nodemailer$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/nodemailer/lib/nodemailer.js [app-route] (ecmascript)");
;
async function sendContractEmail({ contract, property, owner, newUser, tempPassword, isNewUser }) {
    const transporter = createTransport();
    const isSale = contract.type === 'sale';
    const role = isSale ? 'Owner' : 'Tenant';
    const subject = isSale ? `Property Purchase Contract — ${property.title}` : `Lease Agreement — ${property.title}`;
    const fmt = (d)=>d ? new Date(d).toLocaleDateString('en-PK', {
            dateStyle: 'long'
        }) : '—';
    const money = (n)=>n ? `PKR ${Number(n).toLocaleString()}` : '—';
    const credentialsBlock = isNewUser ? `
    <div style="margin:20px 0;padding:16px;background:#fffbeb;border:1px solid #fbbf24;border-radius:8px;">
      <p style="color:#92400e;font-size:13px;font-weight:700;margin:0 0 8px;">Your EstateFlow Account</p>
      <p style="color:#78350f;font-size:13px;margin:4px 0;">Email: <strong>${newUser.email}</strong></p>
      <p style="color:#78350f;font-size:13px;margin:4px 0;">Temporary Password: <strong>${tempPassword}</strong></p>
      <p style="color:#a16207;font-size:11px;margin:8px 0 0;">Please log in and change your password immediately.</p>
    </div>` : '';
    const detailsHtml = isSale ? `
    <tr><td style="color:#6b7280;padding:7px 0;width:45%;">Sale Price</td><td style="color:#111827;font-weight:600;">${money(contract.agreed_price)}</td></tr>
    <tr><td style="color:#6b7280;padding:7px 0;">New Owner</td><td style="color:#111827;">${newUser.first_name} ${newUser.last_name}</td></tr>
    <tr><td style="color:#6b7280;padding:7px 0;">Previous Owner</td><td style="color:#111827;">${owner.first_name} ${owner.last_name}</td></tr>
  ` : `
    <tr><td style="color:#6b7280;padding:7px 0;width:45%;">Tenant</td><td style="color:#111827;">${newUser.first_name} ${newUser.last_name}</td></tr>
    <tr><td style="color:#6b7280;padding:7px 0;">Owner</td><td style="color:#111827;">${owner.first_name} ${owner.last_name}</td></tr>
    <tr><td style="color:#6b7280;padding:7px 0;">Lease Period</td><td style="color:#111827;">${fmt(contract.lease_start)} — ${fmt(contract.lease_end)}</td></tr>
    <tr><td style="color:#6b7280;padding:7px 0;">Monthly Rent</td><td style="color:#111827;font-weight:600;">${money(contract.monthly_rent)}</td></tr>
    <tr><td style="color:#6b7280;padding:7px 0;">Security Deposit</td><td style="color:#111827;">${money(contract.security_deposit)}</td></tr>
    <tr><td style="color:#6b7280;padding:7px 0;">Payment Schedule</td><td style="color:#111827;">${contract.payment_frequency}</td></tr>
  `;
    const makeHtml = (recipientName, forOwner)=>`
<!DOCTYPE html><html><head><meta charset="utf-8"/></head>
<body style="font-family:Arial,sans-serif;background:#f4f6f9;margin:0;padding:0;">
<div style="max-width:620px;margin:30px auto;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,.08);">
  <div style="background:#1e3a5f;padding:28px 32px;text-align:center;">
    <h1 style="color:#fff;margin:0;font-size:22px;">EstateFlow</h1>
    <p style="color:#93c5fd;margin:6px 0 0;font-size:13px;">${isSale ? 'Property Transfer Contract' : 'Lease Agreement'}</p>
  </div>
  <div style="padding:32px;">
    <p style="color:#374151;font-size:15px;margin:0 0 16px;">Dear <strong>${recipientName}</strong>,</p>
    <p style="color:#6b7280;font-size:14px;line-height:1.7;margin:0 0 20px;">
      ${forOwner ? isSale ? 'The sale of your property has been approved and the ownership transfer contract has been finalised.' : 'A lease has been approved for your property. The details are below.' : isSale ? `Congratulations! Your purchase of the property has been approved. You are now the registered owner.` : `Your lease agreement has been finalised. Welcome to your new home!`}
    </p>
    ${!forOwner ? credentialsBlock : ''}
    <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:24px;margin-bottom:24px;">
      <h2 style="color:#1e3a5f;font-size:16px;margin:0 0 16px;border-bottom:1px solid #e2e8f0;padding-bottom:10px;">Contract Details</h2>
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        <tr><td style="color:#6b7280;padding:7px 0;width:45%;">Property</td><td style="color:#111827;font-weight:600;">${property.title}</td></tr>
        <tr><td style="color:#6b7280;padding:7px 0;">Address</td><td style="color:#111827;">${property.street_address}, ${property.city}</td></tr>
        ${detailsHtml}
        <tr><td style="color:#6b7280;padding:7px 0;">Contract Type</td><td><span style="background:${isSale ? '#f0fdf4' : '#eff6ff'};color:${isSale ? '#166534' : '#1d4ed8'};font-size:12px;padding:3px 10px;border-radius:20px;font-weight:600;">${isSale ? 'Property Sale' : 'Lease Agreement'}</span></td></tr>
      </table>
    </div>
    <p style="color:#6b7280;font-size:13px;">For any queries, contact the EstateFlow admin team.</p>
  </div>
  <div style="background:#f1f5f9;padding:18px 32px;text-align:center;border-top:1px solid #e2e8f0;">
    <p style="color:#94a3b8;font-size:12px;margin:0;">© ${new Date().getFullYear()} EstateFlow · Contract Notification</p>
  </div>
</div></body></html>`;
    const sends = [];
    sends.push(transporter.sendMail({
        from: process.env.SMTP_FROM || 'EstateFlow <noreply@estateflow.com>',
        to: newUser.email,
        subject,
        html: makeHtml(`${newUser.first_name} ${newUser.last_name}`, false)
    }));
    if (owner?.email && owner.email !== newUser.email) {
        sends.push(transporter.sendMail({
            from: process.env.SMTP_FROM || 'EstateFlow <noreply@estateflow.com>',
            to: owner.email,
            subject,
            html: makeHtml(`${owner.first_name} ${owner.last_name}`, true)
        }));
    }
    await Promise.all(sends);
}
async function sendPaymentConfirmationEmail({ tenant, owner, property, payment }) {
    const transporter = createTransport();
    const money = (n)=>`PKR ${Number(n).toLocaleString()}`;
    const fmt = (d)=>new Date(d).toLocaleDateString('en-PK', {
            dateStyle: 'long'
        });
    const html = `
<!DOCTYPE html><html><head><meta charset="utf-8"/></head>
<body style="font-family:Arial,sans-serif;background:#f4f6f9;margin:0;padding:0;">
<div style="max-width:620px;margin:30px auto;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,.08);">
  <div style="background:#059669;padding:28px 32px;text-align:center;">
    <h1 style="color:#fff;margin:0;font-size:22px;">EstateFlow</h1>
    <p style="color:#a7f3d0;margin:6px 0 0;font-size:13px;">Payment Received – Awaiting Owner Confirmation</p>
  </div>
  <div style="padding:32px;">
    <p style="color:#374151;font-size:15px;margin:0 0 16px;">Dear <strong>${tenant.first_name} ${tenant.last_name}</strong>,</p>
    <p style="color:#6b7280;font-size:14px;line-height:1.7;margin:0 0 20px;">
      Your rent payment has been successfully processed and is now awaiting approval from your property owner.
      You will receive a final invoice once the payment is confirmed.
    </p>
    <div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:10px;padding:24px;margin-bottom:24px;">
      <h2 style="color:#065f46;font-size:16px;margin:0 0 16px;border-bottom:1px solid #bbf7d0;padding-bottom:10px;">Payment Details</h2>
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        <tr><td style="color:#6b7280;padding:7px 0;width:45%;">Invoice</td><td style="color:#111827;font-weight:600;">#INV-${String(payment.id).padStart(4, '0')}</td></tr>
        <tr><td style="color:#6b7280;padding:7px 0;">Property</td><td style="color:#111827;font-weight:600;">${property.title}</td></tr>
        <tr><td style="color:#6b7280;padding:7px 0;">Amount Paid</td><td style="color:#059669;font-weight:700;font-size:16px;">${money(payment.amount_due)}</td></tr>
        <tr><td style="color:#6b7280;padding:7px 0;">Due Date</td><td style="color:#111827;">${fmt(payment.due_date)}</td></tr>
        <tr><td style="color:#6b7280;padding:7px 0;">Payment Date</td><td style="color:#111827;">${fmt(new Date())}</td></tr>
        <tr><td style="color:#6b7280;padding:7px 0;">Status</td><td><span style="background:#fef3c7;color:#92400e;font-size:12px;padding:3px 10px;border-radius:20px;font-weight:600;">Awaiting Owner Approval</span></td></tr>
      </table>
    </div>
    <p style="color:#6b7280;font-size:13px;">The owner — ${owner.first_name} ${owner.last_name} — will review and approve the payment shortly. A formal invoice will be emailed to you upon approval.</p>
  </div>
  <div style="background:#f1f5f9;padding:18px 32px;text-align:center;border-top:1px solid #e2e8f0;">
    <p style="color:#94a3b8;font-size:12px;margin:0;">© ${new Date().getFullYear()} EstateFlow · Payment Notification</p>
  </div>
</div></body></html>`;
    await transporter.sendMail({
        from: process.env.SMTP_FROM || 'EstateFlow <noreply@estateflow.com>',
        to: tenant.email,
        subject: `Payment Received – Awaiting Approval | ${property.title}`,
        html
    });
}
async function sendOwnerPaymentApprovalEmail({ tenant, owner, property, payment }) {
    const transporter = createTransport();
    const money = (n)=>`PKR ${Number(n).toLocaleString()}`;
    const fmt = (d)=>new Date(d).toLocaleDateString('en-PK', {
            dateStyle: 'long'
        });
    const html = `
<!DOCTYPE html><html><head><meta charset="utf-8"/></head>
<body style="font-family:Arial,sans-serif;background:#f4f6f9;margin:0;padding:0;">
<div style="max-width:620px;margin:30px auto;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,.08);">
  <div style="background:#1e3a5f;padding:28px 32px;text-align:center;">
    <h1 style="color:#fff;margin:0;font-size:22px;">EstateFlow</h1>
    <p style="color:#93c5fd;margin:6px 0 0;font-size:13px;">Action Required – Approve Tenant Payment</p>
  </div>
  <div style="padding:32px;">
    <p style="color:#374151;font-size:15px;margin:0 0 16px;">Dear <strong>${owner.first_name} ${owner.last_name}</strong>,</p>
    <p style="color:#6b7280;font-size:14px;line-height:1.7;margin:0 0 20px;">
      Your tenant <strong>${tenant.first_name} ${tenant.last_name}</strong> has submitted a rent payment for your property.
      Please log in to your Owner Portal to review and approve the payment.
    </p>
    <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:24px;margin-bottom:24px;">
      <h2 style="color:#1e3a5f;font-size:16px;margin:0 0 16px;border-bottom:1px solid #e2e8f0;padding-bottom:10px;">Payment Summary</h2>
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        <tr><td style="color:#6b7280;padding:7px 0;width:45%;">Invoice</td><td style="color:#111827;font-weight:600;">#INV-${String(payment.id).padStart(4, '0')}</td></tr>
        <tr><td style="color:#6b7280;padding:7px 0;">Property</td><td style="color:#111827;font-weight:600;">${property.title}</td></tr>
        <tr><td style="color:#6b7280;padding:7px 0;">Tenant</td><td style="color:#111827;">${tenant.first_name} ${tenant.last_name} (${tenant.email})</td></tr>
        <tr><td style="color:#6b7280;padding:7px 0;">Amount</td><td style="color:#1d4ed8;font-weight:700;font-size:16px;">${money(payment.amount_due)}</td></tr>
        <tr><td style="color:#6b7280;padding:7px 0;">Due Date</td><td style="color:#111827;">${fmt(payment.due_date)}</td></tr>
        <tr><td style="color:#6b7280;padding:7px 0;">Paid On</td><td style="color:#111827;">${fmt(new Date())}</td></tr>
      </table>
    </div>
    <div style="text-align:center;margin:24px 0;">
      <a href="${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/owner/payments"
        style="display:inline-block;background:#f97316;color:#fff;padding:12px 32px;border-radius:8px;font-weight:700;font-size:14px;text-decoration:none;">
        Review &amp; Approve Payment →
      </a>
    </div>
    <p style="color:#6b7280;font-size:13px;">Once you approve, an official invoice will be automatically sent to both you and your tenant.</p>
  </div>
  <div style="background:#f1f5f9;padding:18px 32px;text-align:center;border-top:1px solid #e2e8f0;">
    <p style="color:#94a3b8;font-size:12px;margin:0;">© ${new Date().getFullYear()} EstateFlow · Owner Portal Notification</p>
  </div>
</div></body></html>`;
    await transporter.sendMail({
        from: process.env.SMTP_FROM || 'EstateFlow <noreply@estateflow.com>',
        to: owner.email,
        subject: `Action Required: Approve Rent Payment – ${property.title}`,
        html
    });
}
async function sendPaymentInvoiceEmail({ tenant, owner, property, payment, forOwner }) {
    const transporter = createTransport();
    const money = (n)=>`PKR ${Number(n).toLocaleString()}`;
    const fmt = (d)=>new Date(d).toLocaleDateString('en-PK', {
            dateStyle: 'long'
        });
    const recipient = forOwner ? owner : tenant;
    const html = `
<!DOCTYPE html><html><head><meta charset="utf-8"/></head>
<body style="font-family:Arial,sans-serif;background:#f4f6f9;margin:0;padding:0;">
<div style="max-width:620px;margin:30px auto;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,.08);">
  <div style="background:#1e3a5f;padding:28px 32px;text-align:center;">
    <h1 style="color:#fff;margin:0;font-size:22px;">EstateFlow</h1>
    <p style="color:#93c5fd;margin:6px 0 0;font-size:13px;">Official Payment Invoice</p>
  </div>
  <div style="padding:32px;">
    <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:24px;">
      <div>
        <p style="color:#374151;font-size:15px;margin:0 0 4px;">Dear <strong>${recipient.first_name} ${recipient.last_name}</strong>,</p>
        <p style="color:#6b7280;font-size:13px;margin:0;">
          ${forOwner ? 'Payment received and confirmed for your property.' : 'Your rent payment has been confirmed by the owner.'}
        </p>
      </div>
      <div style="text-align:right;">
        <p style="color:#059669;font-size:20px;font-weight:700;margin:0;">${money(payment.amount_due)}</p>
        <span style="background:#d1fae5;color:#065f46;font-size:11px;padding:2px 8px;border-radius:20px;font-weight:600;">PAID</span>
      </div>
    </div>
    <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:24px;margin-bottom:24px;">
      <div style="display:flex;justify-content:space-between;margin-bottom:16px;padding-bottom:12px;border-bottom:1px solid #e2e8f0;">
        <span style="color:#1e3a5f;font-weight:700;font-size:16px;">INVOICE #INV-${String(payment.id).padStart(4, '0')}</span>
        <span style="color:#6b7280;font-size:13px;">${fmt(new Date())}</span>
      </div>
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        <tr><td style="color:#6b7280;padding:7px 0;width:45%;">Property</td><td style="color:#111827;font-weight:600;">${property.title}</td></tr>
        <tr><td style="color:#6b7280;padding:7px 0;">Address</td><td style="color:#111827;">${property.street_address}, ${property.city}</td></tr>
        <tr><td style="color:#6b7280;padding:7px 0;">Tenant</td><td style="color:#111827;">${tenant.first_name} ${tenant.last_name}</td></tr>
        <tr><td style="color:#6b7280;padding:7px 0;">Owner</td><td style="color:#111827;">${owner.first_name} ${owner.last_name}</td></tr>
        <tr><td style="color:#6b7280;padding:7px 0;">Billing Period</td><td style="color:#111827;">${fmt(payment.due_date)}</td></tr>
        <tr><td style="color:#6b7280;padding:7px 0;">Amount Due</td><td style="color:#111827;">${money(payment.amount_due)}</td></tr>
        <tr style="border-top:2px solid #e2e8f0;">
          <td style="color:#065f46;padding:10px 0 7px;font-weight:700;">Amount Paid</td>
          <td style="color:#059669;font-weight:700;font-size:16px;padding-top:10px;">${money(payment.amount_due)}</td>
        </tr>
      </table>
    </div>
    <p style="color:#6b7280;font-size:13px;">This is an official receipt generated by EstateFlow. Please keep this for your records.</p>
  </div>
  <div style="background:#f1f5f9;padding:18px 32px;text-align:center;border-top:1px solid #e2e8f0;">
    <p style="color:#94a3b8;font-size:12px;margin:0;">© ${new Date().getFullYear()} EstateFlow · Official Invoice</p>
  </div>
</div></body></html>`;
    await transporter.sendMail({
        from: process.env.SMTP_FROM || 'EstateFlow <noreply@estateflow.com>',
        to: recipient.email,
        subject: `Invoice #INV-${String(payment.id).padStart(4, '0')} – Rent Payment Confirmed | ${property.title}`,
        html
    });
}
function createTransport() {
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$nodemailer$2f$lib$2f$nodemailer$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].createTransport({
        host: process.env.SMTP_HOST || 'smtp.gmail.com',
        port: parseInt(process.env.SMTP_PORT || '587'),
        secure: false,
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS
        }
    });
}
async function sendLeaseAgreementEmail({ to, recipientName, role, lease }) {
    const transporter = createTransport();
    const property = lease.properties;
    const tenant = lease.tenant;
    const owner = lease.owner;
    const startDate = new Date(lease.start_date).toLocaleDateString('en-PK', {
        dateStyle: 'long'
    });
    const endDate = new Date(lease.end_date).toLocaleDateString('en-PK', {
        dateStyle: 'long'
    });
    const rent = `PKR ${Number(lease.monthly_rent).toLocaleString()}`;
    const deposit = `PKR ${Number(lease.security_deposit).toLocaleString()}`;
    const html = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8" /></head>
<body style="font-family:Arial,sans-serif;background:#f4f6f9;margin:0;padding:0;">
  <div style="max-width:620px;margin:30px auto;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,.08);">
    <!-- Header -->
    <div style="background:#1e3a5f;padding:28px 32px;text-align:center;">
      <h1 style="color:#fff;margin:0;font-size:22px;letter-spacing:.5px;">EstateFlow</h1>
      <p style="color:#93c5fd;margin:6px 0 0;font-size:13px;">Lease Agreement Confirmation</p>
    </div>

    <!-- Body -->
    <div style="padding:32px;">
      <p style="color:#374151;font-size:15px;margin:0 0 20px;">Dear <strong>${recipientName}</strong>,</p>
      <p style="color:#6b7280;font-size:14px;line-height:1.7;margin:0 0 24px;">
        ${role === 'Tenant' ? 'Your lease agreement has been finalised. Please review the details below.' : 'A new lease has been created for your property. Details are below.'}
      </p>

      <!-- Agreement Card -->
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:24px;margin-bottom:24px;">
        <h2 style="color:#1e3a5f;font-size:16px;margin:0 0 16px;border-bottom:1px solid #e2e8f0;padding-bottom:10px;">Lease Details</h2>

        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          <tr>
            <td style="color:#6b7280;padding:7px 0;width:45%;">Property</td>
            <td style="color:#111827;font-weight:600;">${property?.title || '—'}</td>
          </tr>
          <tr>
            <td style="color:#6b7280;padding:7px 0;">Address</td>
            <td style="color:#111827;">${property?.street_address || ''}, ${property?.city || ''}</td>
          </tr>
          <tr>
            <td style="color:#6b7280;padding:7px 0;">Tenant</td>
            <td style="color:#111827;">${tenant?.first_name} ${tenant?.last_name}</td>
          </tr>
          <tr>
            <td style="color:#6b7280;padding:7px 0;">Owner</td>
            <td style="color:#111827;">${owner?.first_name} ${owner?.last_name}</td>
          </tr>
          <tr>
            <td style="color:#6b7280;padding:7px 0;">Lease Period</td>
            <td style="color:#111827;">${startDate} — ${endDate}</td>
          </tr>
          <tr>
            <td style="color:#6b7280;padding:7px 0;">Monthly Rent</td>
            <td style="color:#111827;font-weight:600;">${rent}</td>
          </tr>
          <tr>
            <td style="color:#6b7280;padding:7px 0;">Security Deposit</td>
            <td style="color:#111827;">${deposit}</td>
          </tr>
          <tr>
            <td style="color:#6b7280;padding:7px 0;">Status</td>
            <td><span style="background:#d1fae5;color:#065f46;font-size:12px;padding:3px 10px;border-radius:20px;font-weight:600;">${lease.status}</span></td>
          </tr>
        </table>
      </div>

      <p style="color:#6b7280;font-size:13px;line-height:1.6;">
        If you have any questions, please contact the EstateFlow admin team.
      </p>
    </div>

    <!-- Footer -->
    <div style="background:#f1f5f9;padding:18px 32px;text-align:center;border-top:1px solid #e2e8f0;">
      <p style="color:#94a3b8;font-size:12px;margin:0;">© ${new Date().getFullYear()} EstateFlow · Automated lease notification</p>
    </div>
  </div>
</body>
</html>`;
    await transporter.sendMail({
        from: process.env.SMTP_FROM || 'EstateFlow <noreply@estateflow.com>',
        to,
        subject: `Lease Agreement — ${property?.title || 'Your Property'}`,
        html
    });
}
}),
"[project]/app/api/payments/[id]/route.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "PATCH",
    ()=>PATCH
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ledger$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/ledger.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/email.js [app-route] (ecmascript)");
;
;
;
;
async function GET(request, { params }) {
    try {
        const { id } = await params;
        const payment = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].payments.findUnique({
            where: {
                id: parseInt(id)
            },
            include: {
                leases: {
                    include: {
                        properties: {
                            select: {
                                title: true,
                                city: true
                            }
                        }
                    }
                },
                users: {
                    select: {
                        first_name: true,
                        last_name: true,
                        email: true
                    }
                }
            }
        });
        if (!payment) return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Payment not found.'
        }, {
            status: 404
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(payment, {
            status: 200
        });
    } catch (error) {
        console.error('Failed to fetch payment:', error);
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
        const { action, status, amount_paid, payment_method_id } = body;
        const paymentId = parseInt(id);
        /* ── Action: tenant submits payment ── */ if (action === 'pay') {
            const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].payments.findUnique({
                where: {
                    id: paymentId
                },
                include: {
                    leases: {
                        include: {
                            properties: {
                                include: {
                                    users_properties_owner_idTousers: {
                                        select: {
                                            id: true,
                                            first_name: true,
                                            last_name: true,
                                            email: true
                                        }
                                    }
                                }
                            }
                        }
                    },
                    users: {
                        select: {
                            id: true,
                            first_name: true,
                            last_name: true,
                            email: true
                        }
                    }
                }
            });
            if (!existing) return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Payment not found.'
            }, {
                status: 404
            });
            if (![
                'Pending',
                'Overdue'
            ].includes(existing.status)) {
                return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                    error: 'Payment cannot be paid in its current state.'
                }, {
                    status: 400
                });
            }
            const updated = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].payments.update({
                where: {
                    id: paymentId
                },
                data: {
                    status: 'Pending_Owner_Approval',
                    amount_paid: existing.amount_due,
                    paid_at: new Date(),
                    payment_method_id: payment_method_id ? parseInt(payment_method_id) : null,
                    updated_at: new Date()
                }
            });
            const property = existing.leases.properties;
            const tenant = existing.users;
            const owner = property.users_properties_owner_idTousers;
            await Promise.allSettled([
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sendPaymentConfirmationEmail"])({
                    tenant,
                    owner,
                    property,
                    payment: existing
                }),
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sendOwnerPaymentApprovalEmail"])({
                    tenant,
                    owner,
                    property,
                    payment: existing
                })
            ]);
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(updated, {
                status: 200
            });
        }
        /* ── Action: owner approves payment ── */ if (action === 'owner_approve') {
            const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].payments.findUnique({
                where: {
                    id: paymentId
                },
                include: {
                    leases: {
                        include: {
                            properties: {
                                include: {
                                    users_properties_owner_idTousers: {
                                        select: {
                                            id: true,
                                            first_name: true,
                                            last_name: true,
                                            email: true
                                        }
                                    }
                                }
                            }
                        }
                    },
                    users: {
                        select: {
                            id: true,
                            first_name: true,
                            last_name: true,
                            email: true
                        }
                    }
                }
            });
            if (!existing) return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Payment not found.'
            }, {
                status: 404
            });
            if (existing.status !== 'Pending_Owner_Approval') {
                return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                    error: 'Only payments awaiting approval can be approved.'
                }, {
                    status: 400
                });
            }
            const updated = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].payments.update({
                where: {
                    id: paymentId
                },
                data: {
                    status: 'Paid',
                    updated_at: new Date()
                }
            });
            const property = existing.leases.properties;
            const tenant = existing.users;
            const owner = property.users_properties_owner_idTousers;
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$ledger$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["postRentCollection"])({
                payment_id: paymentId,
                amount: Number(existing.amount_due),
                payment_date: existing.paid_at || new Date()
            }).catch((err)=>console.error('[ledger] rent collection post failed:', err));
            await Promise.allSettled([
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sendPaymentInvoiceEmail"])({
                    tenant,
                    owner,
                    property,
                    payment: existing,
                    forOwner: false
                }),
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$email$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sendPaymentInvoiceEmail"])({
                    tenant,
                    owner,
                    property,
                    payment: existing,
                    forOwner: true
                })
            ]);
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(updated, {
                status: 200
            });
        }
        /* ── Default: plain field update (admin use) ── */ const data = {};
        if (status) data.status = status;
        if (amount_paid !== undefined) data.amount_paid = parseFloat(amount_paid);
        if (Object.keys(data).length === 0) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'No fields to update.'
            }, {
                status: 400
            });
        }
        const updated = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].payments.update({
            where: {
                id: paymentId
            },
            data: {
                ...data,
                updated_at: new Date()
            }
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(updated, {
            status: 200
        });
    } catch (error) {
        console.error('Failed to update payment:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Internal Server Error.'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__348ec07c._.js.map