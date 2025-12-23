import { useAuth } from '../contexts/AuthContext';

export default function ProfileDebug() {
  const { currentUser, userProfile } = useAuth();

  return (
    <div style={{ padding: '20px', fontFamily: 'monospace' }}>
      <h1>Profile Debug Info</h1>
      
      <h2>Current User:</h2>
      <pre>{JSON.stringify(currentUser, null, 2)}</pre>
      
      <h2>User Profile:</h2>
      <pre>{JSON.stringify(userProfile, null, 2)}</pre>
      
      <h2>Auth Status:</h2>
      <p>Logged in: {currentUser ? 'YES' : 'NO'}</p>
      <p>Profile loaded: {userProfile ? 'YES' : 'NO'}</p>
    </div>
  );
}
