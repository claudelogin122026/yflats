import { redirect } from 'next/navigation';
import { adminCount, getAdmin } from '@/lib/auth';
import AuthForm from '@/components/admin/AuthForm';

export default async function LoginPage() {
  if (await getAdmin()) redirect('/admin');
  if ((await adminCount()) === 0) redirect('/admin/setup');
  return (
    <main id="main" className="admin-auth">
      <div className="box stack" style={{ padding: 32, gap: 20, width: '100%', maxWidth: 420 }}>
        <h1 style={{ fontSize: 30 }}>
          yFlats <span className="highlight bg-yellow">admin</span>
        </h1>
        <p className="muted">Sign in to manage listings and enquiries.</p>
        <AuthForm mode="login" />
      </div>
    </main>
  );
}
