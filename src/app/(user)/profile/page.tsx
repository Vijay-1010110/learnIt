import { getUserSession } from '@/lib/auth';
import { redirect } from 'next/navigation';

export default async function ProfileRedirectPage() {
  const session = await getUserSession();
  
  if (!session) {
    redirect('/login');
  }

  // Redirect to their specific public profile page
  redirect(`/profile/${session.userId}`);
}
