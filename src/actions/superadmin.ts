'use server';

import { prisma } from '@/lib/prisma';
import { isSuperAdmin } from '@/lib/auth';
import { revalidatePath } from 'next/cache';

export async function toggleUserBlock(userId: string, currentStatus: boolean, isInstructor: boolean = false) {
  const superAdmin = await isSuperAdmin();
  if (!superAdmin) {
    throw new Error('Unauthorized');
  }

  const newStatus = !currentStatus;

  if (isInstructor) {
    await prisma.instructor.update({
      where: { id: userId },
      data: { isBlocked: newStatus }
    });
  } else {
    await prisma.user.update({
      where: { id: userId },
      data: { isBlocked: newStatus }
    });
  }

  // Immutable Audit Log
  await prisma.securityAuditLog.create({
    data: {
      superAdminId: superAdmin.id,
      action: newStatus ? (isInstructor ? 'BLOCK_INSTRUCTOR' : 'BLOCK_USER') : (isInstructor ? 'UNBLOCK_INSTRUCTOR' : 'UNBLOCK_USER'),
      targetId: userId,
      details: JSON.stringify({ previousStatus: currentStatus, newStatus })
    }
  });

  revalidatePath('/citadel-os-8x9q2/users');
  return { success: true };
}

export async function approveCoursePublish(requestId: string, courseId: string) {
  const superAdmin = await isSuperAdmin();
  if (!superAdmin) throw new Error('Unauthorized');

  await prisma.$transaction([
    prisma.publishRequest.update({ where: { id: requestId }, data: { status: 'APPROVED' } }),
    prisma.course.update({ where: { id: courseId }, data: { status: 'PUBLISHED' } }),
    prisma.securityAuditLog.create({
      data: {
        superAdminId: superAdmin.id,
        action: 'APPROVE_COURSE',
        targetId: courseId
      }
    })
  ]);

  revalidatePath('/citadel-os-8x9q2/requests');
}

export async function rejectCoursePublish(requestId: string, courseId: string) {
  const superAdmin = await isSuperAdmin();
  if (!superAdmin) throw new Error('Unauthorized');

  await prisma.$transaction([
    prisma.publishRequest.update({ where: { id: requestId }, data: { status: 'REJECTED' } }),
    prisma.securityAuditLog.create({
      data: {
        superAdminId: superAdmin.id,
        action: 'REJECT_COURSE',
        targetId: courseId
      }
    })
  ]);

  revalidatePath('/citadel-os-8x9q2/requests');
}

export async function createAdminTask(formData: FormData) {
  const superAdmin = await isSuperAdmin();
  if (!superAdmin) throw new Error('Unauthorized');

  const title = formData.get('title') as string;
  const description = formData.get('description') as string;
  const assignedToId = formData.get('assignedToId') as string;

  await prisma.adminTask.create({
    data: {
      title,
      description,
      assignedToId
    }
  });

  revalidatePath('/citadel-os-8x9q2/tasks');
}

export async function updateAdminTaskStatus(taskId: string, newStatus: string) {
  const superAdmin = await isSuperAdmin();
  if (!superAdmin) throw new Error('Unauthorized');

  await prisma.adminTask.update({
    where: { id: taskId },
    data: { status: newStatus }
  });

  revalidatePath('/citadel-os-8x9q2/tasks');
}

export async function refundTransaction(transactionId: string) {
  const superAdmin = await isSuperAdmin();
  if (!superAdmin) throw new Error('Unauthorized');

  await prisma.$transaction([
    prisma.transaction.update({ where: { id: transactionId }, data: { status: 'REFUNDED' } }),
    prisma.ledger.updateMany({ where: { transactionId }, data: { status: 'REFUNDED' } }),
    prisma.securityAuditLog.create({
      data: {
        superAdminId: superAdmin.id,
        action: 'ISSUE_REFUND',
        targetId: transactionId
      }
    })
  ]);

  revalidatePath('/citadel-os-8x9q2/financials');
}

export async function settleLedger(ledgerId: string) {
  const superAdmin = await isSuperAdmin();
  if (!superAdmin) throw new Error('Unauthorized');

  await prisma.$transaction([
    prisma.ledger.update({ where: { id: ledgerId }, data: { status: 'PAID' } }),
    prisma.securityAuditLog.create({
      data: {
        superAdminId: superAdmin.id,
        action: 'SETTLE_PAYOUT',
        targetId: ledgerId
      }
    })
  ]);

  revalidatePath('/citadel-os-8x9q2/financials');
}
