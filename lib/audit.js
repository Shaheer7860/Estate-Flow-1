import prisma from '@/lib/prisma';

/**
 * Write a record to audit_logs.
 *
 * @param {object} opts
 * @param {number|null}  opts.userId      - ID of the acting user (null for anonymous)
 * @param {string}       opts.action      - e.g. "LOGIN_FAILED", "UNAUTHORIZED_ACCESS", "PROPERTY_APPROVED"
 * @param {string}       opts.entityType  - e.g. "auth", "properties", "users"
 * @param {number}       opts.entityId    - ID of the affected record (0 when none)
 * @param {object|null}  opts.oldValues   - snapshot before the change
 * @param {object|null}  opts.newValues   - snapshot after / context data
 * @param {string|null}  opts.ipAddress   - caller IP
 */
export async function writeAuditLog({
  userId = null,
  action,
  entityType,
  entityId = 0,
  oldValues = null,
  newValues = null,
  ipAddress = null,
} = {}) {
  try {
    await prisma.audit_logs.create({
      data: {
        user_id:     userId     ? parseInt(userId) : null,
        action:      String(action).slice(0, 50),
        entity_type: String(entityType).slice(0, 50),
        entity_id:   parseInt(entityId) || 0,
        old_values:  oldValues  ?? undefined,
        new_values:  newValues  ?? undefined,
        ip_address:  ipAddress ? String(ipAddress).slice(0, 45) : null,
      },
    });
  } catch (err) {
    console.error('[audit] Failed to write audit log:', err.message);
  }
}

/**
 * Extract the caller's IP from a Next.js Request object.
 */
export function getIp(request) {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    null
  );
}
