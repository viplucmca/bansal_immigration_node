import { redirect } from 'next/navigation';
import { LoginForm } from '@/components/admin/LoginForm';
import { currentAdmin } from '@/lib/admin/auth';

export const dynamic = 'force-dynamic';

type Props = {
  searchParams: Promise<{ error?: string }>;
};

export default async function AdminLoginPage({ searchParams }: Props) {
  if (await currentAdmin()) redirect('/admin');
  const params = await searchParams;
  const error = typeof params.error === 'string' ? params.error : '';

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <LoginForm error={error} />
    </div>
  );
}
