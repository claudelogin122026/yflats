import { redirect } from 'next/navigation';
import { adminCount } from '@/lib/auth';
import AuthForm from '@/components/admin/AuthForm';

export default async function SetupPage() {
  if ((await adminCount()) > 0) redirect('/admin/login');
  return (
    <main id="main" className="admin-auth">
      <div className="box stack" style={{ padding: 32, gap: 20, width: '100%', maxWidth: 440 }}>
        <h1 style={{ fontSize: 30 }}>
          Set up yFlats <span className="highlight bg-yellow">admin</span>
        </h1>
        <p className="muted">Create the first admin account. You need the one-time setup code. After this, add the rest of your team from the Team page.</p>
        <AuthForm mode="setup" />
      </div>
    </main>
  );
}
