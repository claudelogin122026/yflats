'use client';

export default function LogoutButton() {
  return (
    <button
      type="button"
      className="btn admin-btn-sm"
      onClick={async () => {
        await fetch('/api/admin/logout', { method: 'POST' });
        window.location.href = '/admin/login';
      }}
    >
      Sign out
    </button>
  );
}
