import { requireAdminPage } from '@/lib/auth';
import { getDB } from '@/lib/db';
import { newEnquiryCount } from '@/lib/admin-data';
import AdminShell from '@/components/admin/AdminShell';
import TeamManager from '@/components/admin/TeamManager';

export default async function TeamPage() {
  const admin = await requireAdminPage();
  const db = await getDB();
  const { results } = await db.prepare(`SELECT id, name, email, created_at FROM admins ORDER BY created_at`).all<{ id: number; name: string; email: string; created_at: number }>();
  return (
    <AdminShell admin={admin} active="/admin/team" newEnquiries={await newEnquiryCount()}>
      <h1 style={{ fontSize: 34, marginBottom: 20 }}>Team</h1>
      <TeamManager me={admin.id} members={results.map((r) => ({ id: r.id, name: r.name, email: r.email }))} />
    </AdminShell>
  );
}
