import { redirect } from 'next/navigation';
import { pageMetadata } from '@/lib/seo';
import { verifyAdminSession } from '@/lib/adminAuth';

export const metadata = pageMetadata('/admin');
export const dynamic = 'force-dynamic';

export default async function AdminRootPage() {
  const auth = await verifyAdminSession();
  if (auth.ok) {
    redirect('/admin/recruitment');
  }
  redirect('/admin/login');
}
