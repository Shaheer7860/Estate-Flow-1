import prisma from '@/lib/prisma';

/**
 * Resolve a ledger account by its code. Returns null if not found.
 */
async function getAccount(code) {
  return prisma.ledger_accounts.findUnique({ where: { code } });
}

/**
 * Post a double-entry ledger journal entry.
 */
async function postEntry({ entry_date, description, debit_code, credit_code, amount, reference_type, reference_id }) {
  const [debit, credit] = await Promise.all([getAccount(debit_code), getAccount(credit_code)]);
  if (!debit || !credit) return null;

  return prisma.ledger_entries.create({
    data: {
      entry_date:        new Date(entry_date),
      description,
      debit_account_id:  debit.id,
      credit_account_id: credit.id,
      amount:            parseFloat(amount),
      reference_type:    reference_type || null,
      reference_id:      reference_id   ? parseInt(reference_id) : null,
    },
  });
}

/**
 * When a rent payment is collected:
 *   DR  Cash & Bank         (1001)
 *   CR  Rental Revenue      (4001)
 */
export async function postRentCollection({ payment_id, amount, payment_date, description }) {
  return postEntry({
    entry_date:     payment_date || new Date(),
    description:    description  || `Rent collected — payment #${payment_id}`,
    debit_code:     '1001',
    credit_code:    '4001',
    amount,
    reference_type: 'payment',
    reference_id:   payment_id,
  });
}

/**
 * When a security deposit is received:
 *   DR  Cash & Bank        (1001)
 *   CR  Security Deposits  (2001)
 */
export async function postSecurityDeposit({ lease_id, amount, date, description }) {
  return postEntry({
    entry_date:     date || new Date(),
    description:    description || `Security deposit received — lease #${lease_id}`,
    debit_code:     '1001',
    credit_code:    '2001',
    amount,
    reference_type: 'lease',
    reference_id:   lease_id,
  });
}
