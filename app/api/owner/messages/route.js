import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

/**
 * GET /api/owner/messages?owner_id=X
 * Returns one "thread" per (property, sender) pair for the owner's properties,
 * with the last message preview and sender info.
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const ownerId = searchParams.get('owner_id');

    if (!ownerId) {
      return NextResponse.json({ error: 'owner_id is required.' }, { status: 400 });
    }

    const messages = await prisma.property_messages.findMany({
      where: {
        is_owner: false,
        properties: { owner_id: parseInt(ownerId) },
      },
      orderBy: { created_at: 'desc' },
      include: {
        properties: { select: { id: true, title: true } },
        users:      { select: { first_name: true, last_name: true } },
      },
    });

    const threadMap = new Map();
    for (const msg of messages) {
      const key = `${msg.property_id}-${msg.sender_id}`;
      if (!threadMap.has(key)) {
        threadMap.set(key, {
          property_id:    msg.property_id,
          property_title: msg.properties?.title ?? '—',
          sender_id:      msg.sender_id,
          sender_name:    msg.sender_name || `${msg.users?.first_name ?? ''} ${msg.users?.last_name ?? ''}`.trim(),
          last_message:   msg.content,
          last_at:        msg.created_at,
        });
      }
    }

    return NextResponse.json([...threadMap.values()]);
  } catch (error) {
    console.error('[owner/messages GET]', error);
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}
