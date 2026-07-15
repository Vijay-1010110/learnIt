import { prisma } from '@/lib/prisma';

export async function checkProStatus(userId: string): Promise<boolean> {
  if (!userId) return false;

  const profile = await prisma.userProfile.findUnique({
    where: { userId },
  });

  if (!profile || profile.subscriptionStatus !== 'ACTIVE') {
    return false;
  }

  // Robust expiration check
  if (profile.currentPeriodEnd && profile.currentPeriodEnd < new Date()) {
    // Subscription has expired
    await prisma.userProfile.update({
      where: { userId },
      data: { subscriptionStatus: 'NONE' }, // Downgrade to NONE
    });
    return false;
  }

  return true;
}
