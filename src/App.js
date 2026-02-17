import React, { useState, useEffect } from 'react';


const App = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  
  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch('https://jsonplaceholder.typicode.com/users');

      if (!response.ok) {
        throw new Error(`API Error: ${response.status} - ${response.statusText}`);
      }
     
      const data = await response.json();

      const transformedUsers = data.map(user => ({
        id: user.id,
        name: user.name,
        email: user.email,
        city: user.address.city
      }));

      setUsers(transformedUsers);

    } catch (err) {
      setError(err.message || 'Failed to fetch user data');
      console.error('Error fetching users:', err);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    fetchUsers();
  }, []);


  const styles = {
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '20px',
      fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
      backgroundColor: '#f5f7fa',
      minHeight: '100vh'
    },
    header: {
      textAlign: 'center',
      marginBottom: '30px',
      paddingBottom: '20px',
      borderBottom: '3px solid #2563eb'
    },
    title: {
      fontSize: '2.5rem',
      color: '#1f2937',
      margin: '0 0 10px 0',
      fontWeight: '700'
    },
    button: {
      padding: '12px 30px',
      fontSize: '1rem',
      backgroundColor: '#2563eb',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      fontWeight: '600',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      marginBottom: '30px'
    },
    loading: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '60px 20px',
      gap: '20px'
    },
    spinner: {
      width: '50px',
      height: '50px',
      border: '4px solid #e5e7eb',
      borderTop: '4px solid #2563eb',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite'
    },
    error: {
      backgroundColor: '#fee2e2',
      border: '2px solid #dc2626',
      borderRadius: '8px',
      padding: '20px',
      marginBottom: '30px',
      color: '#991b1b'
    },
    cards: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
      gap: '20px',
      marginTop: '20px'
    },
    card: {
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '20px',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
      border: '1px solid #e5e7eb'
    },
    cardHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: '15px',
      marginBottom: '15px',
      paddingBottom: '15px',
      borderBottom: '1px solid #e5e7eb'
    },
    avatar: {
      width: '50px',
      height: '50px',
      borderRadius: '50%',
      backgroundColor: '#dbeafe',
      border: '2px solid #2563eb',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '1.5rem',
      fontWeight: '700',
      color: '#2563eb'
    },
    infoItem: {
      marginBottom: '10px'
    },
    label: {
      fontWeight: '600',
      color: '#374151'
    },
    value: {
      color: '#6b7280',
      margin: '5px 0 0 0'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>📋 User Data Fetcher</h1>
        <p>Fetching user information using async/await</p>
      </div>

      <div style={{textAlign: 'center'}}>
        <button 
          onClick={fetchUsers} 
          style={styles.button}
          disabled={loading}
        >
          {loading ? '⏳ Loading...' : '🔄 Refresh Data'}
        </button>
      </div>

      {loading && (
        <div style={styles.loading}>
          <div style={styles.spinner}></div>
          <p>Fetching user data...</p>
        </div>
      )}

      {error && (
        <div style={styles.error}>
          <strong>⚠️ Error:</strong> {error}
          <br />
          <button onClick={fetchUsers} style={{...styles.button, marginTop: '10px'}}>
            Retry
          </button>
        </div>
      )}

      {!loading && !error && users.length > 0 && (
        <div>
          <h2>Users List ({users.length} users found)</h2>
          <div style={styles.cards}>
            {users.map((user) => (
              <div key={user.id} style={styles.card}>
                <div style={styles.cardHeader}>
                  <div style={styles.avatar}>{user.name.charAt(0)}</div>
                  <h3 style={{margin: '0'}}>{user.name}</h3>
                </div>
                <div style={styles.infoItem}>
                  <span style={styles.label}>📧 Email:</span>
                  <p style={styles.value}>{user.email}</p>
                </div>
                <div style={styles.infoItem}>
                  <span style={styles.label}>🏙️ City:</span>
                  <p style={styles.value}>{user.city}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default App;