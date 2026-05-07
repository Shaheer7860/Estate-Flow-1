import nodemailer from 'nodemailer';

/**
 * Send contract approval email to new user (buyer/tenant) and property owner.
 */
export async function sendContractEmail({ contract, property, owner, newUser, tempPassword, isNewUser }) {
  const transporter = createTransport();
  const isSale      = contract.type === 'sale';
  const role        = isSale ? 'Owner' : 'Tenant';
  const subject     = isSale ? `Property Purchase Contract — ${property.title}` : `Lease Agreement — ${property.title}`;

  const fmt = (d) => d ? new Date(d).toLocaleDateString('en-PK', { dateStyle: 'long' }) : '—';
  const money = (n) => n ? `PKR ${Number(n).toLocaleString()}` : '—';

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

  const makeHtml = (recipientName, forOwner) => `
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
      ${forOwner
        ? (isSale ? 'The sale of your property has been approved and the ownership transfer contract has been finalised.'
                  : 'A lease has been approved for your property. The details are below.')
        : (isSale ? `Congratulations! Your purchase of the property has been approved. You are now the registered owner.`
                  : `Your lease agreement has been finalised. Welcome to your new home!`)}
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
    from:    process.env.SMTP_FROM || 'EstateFlow <noreply@estateflow.com>',
    to:      newUser.email,
    subject,
    html:    makeHtml(`${newUser.first_name} ${newUser.last_name}`, false),
  }));

  if (owner?.email && owner.email !== newUser.email) {
    sends.push(transporter.sendMail({
      from:    process.env.SMTP_FROM || 'EstateFlow <noreply@estateflow.com>',
      to:      owner.email,
      subject,
      html:    makeHtml(`${owner.first_name} ${owner.last_name}`, true),
    }));
  }

  await Promise.all(sends);
}

/**
 * Email to tenant confirming their payment has been submitted and is awaiting owner approval.
 */
export async function sendPaymentConfirmationEmail({ tenant, owner, property, payment }) {
  const transporter = createTransport();
  const money = n => `PKR ${Number(n).toLocaleString()}`;
  const fmt   = d => new Date(d).toLocaleDateString('en-PK', { dateStyle: 'long' });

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
        <tr><td style="color:#6b7280;padding:7px 0;width:45%;">Invoice</td><td style="color:#111827;font-weight:600;">#INV-${String(payment.id).padStart(4,'0')}</td></tr>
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
    from:    process.env.SMTP_FROM || 'EstateFlow <noreply@estateflow.com>',
    to:      tenant.email,
    subject: `Payment Received – Awaiting Approval | ${property.title}`,
    html,
  });
}

/**
 * Email to owner notifying them a tenant payment is pending their approval.
 */
export async function sendOwnerPaymentApprovalEmail({ tenant, owner, property, payment }) {
  const transporter = createTransport();
  const money = n => `PKR ${Number(n).toLocaleString()}`;
  const fmt   = d => new Date(d).toLocaleDateString('en-PK', { dateStyle: 'long' });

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
        <tr><td style="color:#6b7280;padding:7px 0;width:45%;">Invoice</td><td style="color:#111827;font-weight:600;">#INV-${String(payment.id).padStart(4,'0')}</td></tr>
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
    from:    process.env.SMTP_FROM || 'EstateFlow <noreply@estateflow.com>',
    to:      owner.email,
    subject: `Action Required: Approve Rent Payment – ${property.title}`,
    html,
  });
}

/**
 * Invoice email sent to both tenant and owner once owner approves a payment.
 */
export async function sendPaymentInvoiceEmail({ tenant, owner, property, payment, forOwner }) {
  const transporter = createTransport();
  const money = n => `PKR ${Number(n).toLocaleString()}`;
  const fmt   = d => new Date(d).toLocaleDateString('en-PK', { dateStyle: 'long' });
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
        <span style="color:#1e3a5f;font-weight:700;font-size:16px;">INVOICE #INV-${String(payment.id).padStart(4,'0')}</span>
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
    from:    process.env.SMTP_FROM || 'EstateFlow <noreply@estateflow.com>',
    to:      recipient.email,
    subject: `Invoice #INV-${String(payment.id).padStart(4,'0')} – Rent Payment Confirmed | ${property.title}`,
    html,
  });
}

/* ─────────────────────────────────────────────
   SALE PAYMENT EMAILS
───────────────────────────────────────────── */

export async function sendBuyerWelcomeAndPaymentEmail({ buyer, seller, property, salePayment, tempPassword, isNewUser }) {
  const transporter = createTransport();
  const portalUrl   = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/owner/sale-payments`;
  const loginUrl    = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/auth/login?portal=owner`;
  const money = n => `PKR ${Number(n).toLocaleString()}`;
  const html = `<!DOCTYPE html><html><body style="margin:0;padding:0;background:#f8fafc;font-family:'Segoe UI',sans-serif;">
<div style="max-width:600px;margin:32px auto;background:#fff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;">
  <div style="background:linear-gradient(135deg,#7c3aed,#4f46e5);padding:36px 32px;text-align:center;">
    <h1 style="color:#fff;margin:0;font-size:24px;">🏠 Property Purchase Initiated</h1>
    <p style="color:#c4b5fd;margin:8px 0 0;">${property.title}</p>
  </div>
  <div style="padding:32px;">
    <p style="color:#374151;">Hi <strong>${buyer.first_name}</strong>,</p>
    <p style="color:#6b7280;margin-bottom:20px;">
      <strong>${seller.first_name} ${seller.last_name}</strong> has marked the following property as sold to you.
      To proceed, you need to complete the sale payment through your owner portal.
    </p>
    <div style="background:#f5f3ff;border:1px solid #ddd6fe;border-radius:12px;padding:20px;margin:0 0 24px;">
      <h3 style="margin:0 0 12px;color:#5b21b6;">${property.title}</h3>
      <table style="width:100%;font-size:14px;color:#374151;border-collapse:collapse;">
        <tr><td style="padding:4px 0;color:#6b7280;">Agreed Price</td><td style="text-align:right;font-weight:700;">${money(salePayment.amount)}</td></tr>
        <tr><td style="padding:4px 0;color:#6b7280;">Seller</td><td style="text-align:right;">${seller.first_name} ${seller.last_name}</td></tr>
        <tr><td style="padding:4px 0;color:#6b7280;">Location</td><td style="text-align:right;">${property.city || ''}${property.state ? ', ' + property.state : ''}</td></tr>
      </table>
    </div>
    ${isNewUser ? `
    <div style="background:#fefce8;border:1px solid #fde047;border-radius:12px;padding:20px;margin:0 0 24px;">
      <p style="color:#854d0e;font-weight:700;margin:0 0 12px;">Your New Owner Portal Account</p>
      <table style="width:100%;font-size:14px;color:#374151;border-collapse:collapse;">
        <tr><td style="padding:4px 0;color:#6b7280;">Email</td><td style="text-align:right;font-weight:600;">${buyer.email}</td></tr>
        <tr><td style="padding:4px 0;color:#6b7280;">Temporary Password</td><td style="text-align:right;font-weight:700;letter-spacing:2px;">${tempPassword}</td></tr>
        <tr><td style="padding:4px 0;color:#6b7280;">Portal</td><td style="text-align:right;"><a href="${loginUrl}" style="color:#7c3aed;">Owner Portal Login →</a></td></tr>
      </table>
      <p style="color:#854d0e;font-size:12px;margin:12px 0 0;">Please change your password after first login.</p>
    </div>` : ''}
    <div style="text-align:center;margin:8px 0 24px;">
      <a href="${portalUrl}" style="background:#7c3aed;color:#fff;text-decoration:none;padding:14px 32px;border-radius:8px;font-weight:600;display:inline-block;">Complete Sale Payment →</a>
    </div>
    <p style="color:#9ca3af;font-size:13px;">Once you submit payment and the seller approves, an invoice will be sent to both parties and the admin will finalise the transfer contract.</p>
  </div>
  <div style="background:#f1f5f9;padding:16px 32px;text-align:center;border-top:1px solid #e2e8f0;">
    <p style="color:#94a3b8;font-size:12px;margin:0;">© ${new Date().getFullYear()} EstateFlow</p>
  </div>
</div></body></html>`;
  await transporter.sendMail({
    from: process.env.SMTP_FROM || 'EstateFlow <noreply@estateflow.com>',
    to:   buyer.email,
    subject: `Action Required: Complete Your Purchase Payment for "${property.title}"`,
    html,
  });
}

export async function sendSalePaymentRequestEmail({ buyer, seller, property, salePayment }) {
  const transporter = createTransport();
  const portalUrl = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/owner/sale-payments`;
  const html = `<!DOCTYPE html><html><body style="margin:0;padding:0;background:#f8fafc;font-family:'Segoe UI',sans-serif;">
<div style="max-width:600px;margin:32px auto;background:#fff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;">
  <div style="background:linear-gradient(135deg,#7c3aed,#4f46e5);padding:36px 32px;text-align:center;">
    <h1 style="color:#fff;margin:0;font-size:24px;">Sale Payment Required</h1>
    <p style="color:#c4b5fd;margin:8px 0 0;">A property purchase awaits your payment</p>
  </div>
  <div style="padding:32px;">
    <p style="color:#374151;">Hi <strong>${buyer.first_name}</strong>,</p>
    <p style="color:#6b7280;">You have an outstanding sale payment for the property below. Please visit your portal to complete the payment and proceed with the purchase.</p>
    <div style="background:#f5f3ff;border:1px solid #ddd6fe;border-radius:12px;padding:20px;margin:24px 0;">
      <h3 style="margin:0 0 12px;color:#5b21b6;">${property.title}</h3>
      <table style="width:100%;font-size:14px;color:#374151;border-collapse:collapse;">
        <tr><td style="padding:4px 0;color:#6b7280;">Agreed Price</td><td style="text-align:right;font-weight:700;">PKR ${Number(salePayment.amount).toLocaleString()}</td></tr>
        <tr><td style="padding:4px 0;color:#6b7280;">Payment Type</td><td style="text-align:right;">${salePayment.payment_type}</td></tr>
        <tr><td style="padding:4px 0;color:#6b7280;">Seller</td><td style="text-align:right;">${seller.first_name} ${seller.last_name}</td></tr>
      </table>
    </div>
    <div style="text-align:center;margin:24px 0;">
      <a href="${portalUrl}" style="background:#7c3aed;color:#fff;text-decoration:none;padding:14px 32px;border-radius:8px;font-weight:600;display:inline-block;">Complete Payment →</a>
    </div>
  </div>
  <div style="background:#f1f5f9;padding:16px 32px;text-align:center;border-top:1px solid #e2e8f0;">
    <p style="color:#94a3b8;font-size:12px;margin:0;">© ${new Date().getFullYear()} EstateFlow</p>
  </div>
</div></body></html>`;
  await transporter.sendMail({
    from: process.env.SMTP_FROM || 'EstateFlow <noreply@estateflow.com>',
    to: buyer.email,
    subject: `Action Required: Sale Payment for "${property.title}"`,
    html,
  });
}

export async function sendSalePaymentSellerNotificationEmail({ buyer, seller, property, salePayment }) {
  const transporter = createTransport();
  const portalUrl = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/owner/sale-payments`;
  const html = `<!DOCTYPE html><html><body style="margin:0;padding:0;background:#f8fafc;font-family:'Segoe UI',sans-serif;">
<div style="max-width:600px;margin:32px auto;background:#fff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;">
  <div style="background:linear-gradient(135deg,#059669,#047857);padding:36px 32px;text-align:center;">
    <h1 style="color:#fff;margin:0;font-size:24px;">Payment Submitted — Approval Required</h1>
    <p style="color:#a7f3d0;margin:8px 0 0;">The buyer has submitted payment for your property</p>
  </div>
  <div style="padding:32px;">
    <p style="color:#374151;">Hi <strong>${seller.first_name}</strong>,</p>
    <p style="color:#6b7280;"><strong>${buyer.first_name} ${buyer.last_name}</strong> has submitted a ${salePayment.payment_type.toLowerCase()} payment for <strong>${property.title}</strong>. Please review and approve to finalise the sale.</p>
    <div style="background:#ecfdf5;border:1px solid #a7f3d0;border-radius:12px;padding:20px;margin:24px 0;">
      <table style="width:100%;font-size:14px;color:#374151;border-collapse:collapse;">
        <tr><td style="padding:4px 0;color:#6b7280;">Property</td><td style="text-align:right;font-weight:700;">${property.title}</td></tr>
        <tr><td style="padding:4px 0;color:#6b7280;">Amount</td><td style="text-align:right;font-weight:700;color:#059669;">PKR ${Number(salePayment.amount).toLocaleString()}</td></tr>
        <tr><td style="padding:4px 0;color:#6b7280;">Method</td><td style="text-align:right;">${salePayment.payment_type}</td></tr>
        <tr><td style="padding:4px 0;color:#6b7280;">Buyer</td><td style="text-align:right;">${buyer.first_name} ${buyer.last_name} · ${buyer.email}</td></tr>
      </table>
    </div>
    <div style="text-align:center;margin:24px 0;">
      <a href="${portalUrl}" style="background:#059669;color:#fff;text-decoration:none;padding:14px 32px;border-radius:8px;font-weight:600;display:inline-block;">Review & Approve →</a>
    </div>
  </div>
  <div style="background:#f1f5f9;padding:16px 32px;text-align:center;border-top:1px solid #e2e8f0;">
    <p style="color:#94a3b8;font-size:12px;margin:0;">© ${new Date().getFullYear()} EstateFlow</p>
  </div>
</div></body></html>`;
  await transporter.sendMail({
    from: process.env.SMTP_FROM || 'EstateFlow <noreply@estateflow.com>',
    to: seller.email,
    subject: `Approval Needed: Sale Payment Received for "${property.title}"`,
    html,
  });
}

export async function sendSaleInvoiceEmail({ recipient, buyer, seller, property, salePayment }) {
  const transporter = createTransport();
  const ref = `SALE-${String(salePayment.id).padStart(4, '0')}`;
  const html = `<!DOCTYPE html><html><body style="margin:0;padding:0;background:#f8fafc;font-family:'Segoe UI',sans-serif;">
<div style="max-width:600px;margin:32px auto;background:#fff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;">
  <div style="background:linear-gradient(135deg,#d97706,#b45309);padding:36px 32px;text-align:center;">
    <h1 style="color:#fff;margin:0;font-size:24px;">Sale Payment Invoice</h1>
    <p style="color:#fde68a;margin:8px 0 0;">Reference: ${ref}</p>
  </div>
  <div style="padding:32px;">
    <p style="color:#374151;">Dear <strong>${recipient.first_name} ${recipient.last_name}</strong>,</p>
    <p style="color:#6b7280;">The sale payment for <strong>${property.title}</strong> has been approved. Please find the official invoice details below.</p>
    <div style="background:#fffbeb;border:1px solid #fde68a;border-radius:12px;padding:24px;margin:24px 0;">
      <div style="border-bottom:1px solid #fde68a;padding-bottom:16px;margin-bottom:16px;">
        <h3 style="margin:0;color:#92400e;">Invoice ${ref}</h3>
        <p style="margin:4px 0 0;color:#78350f;font-size:13px;">Date: ${new Date(salePayment.approved_at || Date.now()).toLocaleDateString('en-PK', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
      </div>
      <table style="width:100%;font-size:14px;color:#374151;border-collapse:collapse;">
        <tr><td style="padding:6px 0;color:#6b7280;">Property</td><td style="text-align:right;font-weight:700;">${property.title}</td></tr>
        <tr><td style="padding:6px 0;color:#6b7280;">Location</td><td style="text-align:right;">${property.city}${property.state ? ', ' + property.state : ''}</td></tr>
        <tr><td style="padding:6px 0;color:#6b7280;">Buyer</td><td style="text-align:right;">${buyer.first_name} ${buyer.last_name}</td></tr>
        <tr><td style="padding:6px 0;color:#6b7280;">Seller</td><td style="text-align:right;">${seller.first_name} ${seller.last_name}</td></tr>
        <tr><td style="padding:6px 0;color:#6b7280;">Payment Method</td><td style="text-align:right;">${salePayment.payment_type}</td></tr>
        <tr style="border-top:2px solid #fde68a;">
          <td style="padding:12px 0 4px;font-weight:700;font-size:16px;color:#92400e;">Sale Amount</td>
          <td style="text-align:right;font-weight:700;font-size:18px;color:#92400e;">PKR ${Number(salePayment.amount).toLocaleString()}</td>
        </tr>
      </table>
    </div>
    <p style="color:#6b7280;font-size:13px;text-align:center;">The admin will now proceed to create the official transfer contract. You will be notified once it is ready.</p>
  </div>
  <div style="background:#f1f5f9;padding:16px 32px;text-align:center;border-top:1px solid #e2e8f0;">
    <p style="color:#94a3b8;font-size:12px;margin:0;">© ${new Date().getFullYear()} EstateFlow · Official Sale Invoice</p>
  </div>
</div></body></html>`;
  await transporter.sendMail({
    from: process.env.SMTP_FROM || 'EstateFlow <noreply@estateflow.com>',
    to: recipient.email,
    subject: `Sale Invoice ${ref} – ${property.title} | EstateFlow`,
    html,
  });
}

function createTransport() {
  return nodemailer.createTransport({
    host:   process.env.SMTP_HOST   || 'smtp.gmail.com',
    port:   parseInt(process.env.SMTP_PORT || '587'),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

/**
 * Send a lease agreement email to a single recipient.
 *
 * @param {object} opts
 * @param {string}  opts.to          - recipient email
 * @param {string}  opts.recipientName
 * @param {string}  opts.role        - 'Tenant' | 'Owner'
 * @param {object}  opts.lease       - lease record with nested property + tenant + owner
 */
export async function sendLeaseAgreementEmail({ to, recipientName, role, lease }) {
  const transporter = createTransport();

  const property  = lease.properties;
  const tenant    = lease.tenant;
  const owner     = lease.owner;
  const startDate = new Date(lease.start_date).toLocaleDateString('en-PK', { dateStyle: 'long' });
  const endDate   = new Date(lease.end_date).toLocaleDateString('en-PK',   { dateStyle: 'long' });
  const rent      = `PKR ${Number(lease.monthly_rent).toLocaleString()}`;
  const deposit   = `PKR ${Number(lease.security_deposit).toLocaleString()}`;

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
        ${role === 'Tenant'
          ? 'Your lease agreement has been finalised. Please review the details below.'
          : 'A new lease has been created for your property. Details are below.'}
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
    from:    process.env.SMTP_FROM || 'EstateFlow <noreply@estateflow.com>',
    to,
    subject: `Lease Agreement — ${property?.title || 'Your Property'}`,
    html,
  });
}
