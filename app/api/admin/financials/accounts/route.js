import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

const DEFAULT_ACCOUNTS = [
  { code: '1001', name: 'Cash & Bank',          account_type: 'Asset',     description: 'Cash and bank balances' },
  { code: '1100', name: 'Rent Receivable',       account_type: 'Asset',     description: 'Tenant rent owed but not yet collected' },
  { code: '2001', name: 'Security Deposits',     account_type: 'Liability', description: 'Tenant security deposit balances' },
  { code: '3001', name: 'Owner Equity',          account_type: 'Equity',    description: 'Owner capital account' },
  { code: '4001', name: 'Rental Revenue',        account_type: 'Revenue',   description: 'Income from tenant rent' },
  { code: '5002', name: 'Utilities Expense',     account_type: 'Expense',   description: 'Electricity, water, gas costs' },
  { code: '5003', name: 'Management Fee Expense',account_type: 'Expense',   description: 'Property management fees paid' },
];

export async function GET() {
  try {
    const accounts = await prisma.ledger_accounts.findMany({
      where: { is_active: true },
      orderBy: { code: 'asc' },
    });
    return NextResponse.json(accounts);
  } catch (error) {
    console.error('Failed to fetch ledger accounts:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();

    // Seed default accounts if requested
    if (body.seed) {
      const seeded = [];
      for (const acct of DEFAULT_ACCOUNTS) {
        const existing = await prisma.ledger_accounts.findUnique({ where: { code: acct.code } });
        if (!existing) {
          const created = await prisma.ledger_accounts.create({ data: acct });
          seeded.push(created);
        }
      }
      return NextResponse.json({ seeded: seeded.length, message: `${seeded.length} accounts created.` });
    }

    const { code, name, account_type, description } = body;
    if (!code || !name || !account_type) {
      return NextResponse.json({ error: 'code, name, and account_type are required.' }, { status: 400 });
    }

    const account = await prisma.ledger_accounts.create({ data: { code, name, account_type, description } });
    return NextResponse.json(account, { status: 201 });
  } catch (error) {
    console.error('Failed to create ledger account:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
