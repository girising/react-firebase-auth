/**
 * Dashboard — example protected page.
 *
 * Shows the signed-in user's profile and how to call an authenticated API.
 */
import { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import api from '../api/client';

export default function Dashboard() {
  const { user, signOut } = useAuth();
  const [apiData, setApiData] = useState(null);
  const [apiError, setApiError] = useState('');

  // Example: call a protected backend endpoint
  useEffect(() => {
    api.get('/api/me')
      .then(res => setApiData(res.data))
      .catch(err => setApiError(err.message));
  }, []);

  return (
    <div style={{ maxWidth: 600, margin: '60px auto', padding: '0 20px' }}>
      <div style={{
        background: '#fff', borderRadius: 16, padding: 32,
        boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
      }}>
        {/* User profile */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
          {user?.photoURL && (
            <img src={user.photoURL} alt="" style={{ width: 48, height: 48, borderRadius: '50%' }} />
          )}
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: '#0f172a', margin: 0 }}>
              {user?.displayName}
            </h2>
            <p style={{ fontSize: 13, color: '#64748b', margin: 0 }}>{user?.email}</p>
          </div>
        </div>

        {/* Firebase token info */}
        <div style={{
          background: '#f8fafc', borderRadius: 10, padding: 16, marginBottom: 20,
          border: '1px solid #e2e8f0',
        }}>
          <p style={{ fontSize: 12, fontWeight: 600, color: '#64748b', marginBottom: 8 }}>
            FIREBASE UID
          </p>
          <code style={{ fontSize: 12, color: '#0f172a', wordBreak: 'break-all' }}>
            {user?.uid}
          </code>
        </div>

        {/* API response */}
        {apiData && (
          <div style={{
            background: '#f0fdf4', borderRadius: 10, padding: 16, marginBottom: 20,
            border: '1px solid #bbf7d0',
          }}>
            <p style={{ fontSize: 12, fontWeight: 600, color: '#16a34a', marginBottom: 8 }}>
              BACKEND RESPONSE (JWT verified)
            </p>
            <pre style={{ fontSize: 12, color: '#0f172a', margin: 0 }}>
              {JSON.stringify(apiData, null, 2)}
            </pre>
          </div>
        )}

        {apiError && (
          <p style={{ fontSize: 12, color: '#dc2626', marginBottom: 16 }}>
            API error: {apiError} (start the backend server to test)
          </p>
        )}

        <button
          onClick={signOut}
          style={{
            padding: '10px 20px', borderRadius: 8, border: '1px solid #e2e8f0',
            background: '#fff', cursor: 'pointer', fontSize: 14, color: '#64748b',
          }}
        >
          Sign out
        </button>
      </div>
    </div>
  );
}
