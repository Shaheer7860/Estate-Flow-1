import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const from  = searchParams.get('from');
    const to    = searchParams.get('to');

    const dateFilter = {};
    if (from) dateFilter.gte = new Date(from);
    if (to)   dateFilter.lte = new Date(to + 'T23:59:59');

    const accounts = await prisma.ledger_accounts.findMany({
      where: { is_active: true },
      orderBy: { code: 'asc' },
      include: {
        debit_entries: {
          where: from || to ? { entry_date: dateFilter } : undefined,
          select: { amount: true },
        },
        credit_entries: {
          where: from || to ? { entry_date: dateFilter } : undefined,
          select: { amount: true },
        },
      },
    });

    const rows = accounts.map(acct => {
      const totalDebits  = acct.debit_entries.reduce((s, e) => s + Number(e.amount), 0);
      const totalCredits = acct.credit_entries.reduce((s, e) => s + Number(e.amount), 0);

      // Normal balance rules
      const isDebitNormal = ['Asset', 'Expense'].includes(acct.account_type);
      const balance = isDebitNormal ? totalDebits - totalCredits : totalCredits - totalDebits;

      return {
        id:           acct.id,
        code:         acct.code,
        name:         acct.name,
        account_type: acct.account_type,
        total_debits:  totalDebits,
        total_credits: totalCredits,
        balance,
      };
    });

    const totals = rows.reduce(
      (acc, r) => ({
        total_debits:  acc.total_debits  + r.total_debits,
        total_credits: acc.total_credits + r.total_credits,
        net_balance:   acc.net_balance   + r.balance,
      }),
      { total_debits: 0, total_credits: 0, net_balance: 0 }
    );

    return NextResponse.json({ rows, totals });
  } catch (error) {
    console.error('Trial balance error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { entry_date, description, debit_account_id, credit_account_id, amount, reference_type, reference_id } = await request.json();

    if (!entry_date || !description || !debit_account_id || !credit_account_id || !amount) {
      return NextResponse.json({ error: 'entry_date, description, debit_account_id, credit_account_id, and amount are required.' }, { status: 400 });
    }

    if (debit_account_id === credit_account_id) {
      return NextResponse.json({ error: 'Debit and credit accounts must be different.' }, { status: 400 });
    }

    const entry = await prisma.ledger_entries.create({
      data: {
        entry_date:       new Date(entry_date),
        description,
        debit_account_id: parseInt(debit_account_id),
        credit_account_id:parseInt(credit_account_id),
        amount:           parseFloat(amount),
        reference_type:   reference_type || null,
        reference_id:     reference_id   ? parseInt(reference_id) : null,
      },
      include: {
        debit_account:  { select: { code: true, name: true } },
        credit_account: { select: { code: true, name: true } },
      },
    });

    return NextResponse.json(entry, { status: 201 });
  } catch (error) {
    console.error('Failed to create ledger entry:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
