'use server';
import { prisma } from '@/lib/prisma';
import { getUserSession } from '@/lib/auth';
import { revalidatePath } from 'next/cache';

export async function markLedgerPaid(ledgerId: string) {
  const session = await getUserSession();
  
  if (!session || session.role !== 'SUPERADMIN') {
    return { error: 'Unauthorized' };
  }

  await prisma.ledger.update({
    where: { id: ledgerId },
    data: { status: 'PAID' }
  });

  // Log the action
  await prisma.securityAuditLog.create({
    data: {
      superAdminId: session.userId,
      action: 'MARK_LEDGER_PAID',
      targetId: ledgerId,
      details: JSON.stringify({ previousStatus: 'PENDING', newStatus: 'PAID' })
    }
  });

  revalidatePath('/admin/payouts');
  revalidatePath('/admin/earnings'); // For the instructor's dashboard
  return { success: true };
}
