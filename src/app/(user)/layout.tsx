import { getUserSession } from '@/lib/auth';
import { redirect } from 'next/navigation';

export default async function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getUserSession();
  
  // Protect all routes inside (user)
  if (!session) {
    redirect('/login');
  }

  return (
    <>
      {children}
    </>
  );
}
