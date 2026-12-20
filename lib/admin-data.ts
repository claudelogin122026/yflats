import 'server-only';
import { getDB } from './db';

export async function newEnquiryCount() {
  const db = await getDB();
  const r = await db.prepare(`SELECT COUNT(*) AS n FROM enquiries WHERE status = 'new'`).first<{ n: number }>();
  return r?.n ?? 0;
}
