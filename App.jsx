import { useState } from 'react';
import LoginPage from './LoginPage';
import SignupPage from './SignupPage';

export default function App() {
  const [view, setView] = useState('login'); // 'login' | 'signup'
  const [notice, setNotice] = useState('');

  const handleLogin = ({ email }) => {
    setNotice(`Logged in as ${email} (Login UI preview)`);
  };

  const handleSignup = ({ name, email, genderIllustration }) => {
    setNotice(
      `Account created for ${name} (${email}) with "${genderIllustration}" mascot (Registration UI preview)`
    );
  };

  const handleForgotPassword = () => {
    setNotice('Password reset flow triggered (demo UI preview)');
  };

  return (
    <div>
      {notice && (
        <div
          role="status"
          style={{
            position: 'fixed',
            top: 16,
            right: 16,
            zIndex: 1000,
            background: '#24234A',
            color: '#FFFFFF',
            padding: '10px 16px',
            borderRadius: 9999,
            fontSize: '0.85rem',
            fontWeight: 600,
            boxShadow: '0 8px 24px rgba(36, 35, 74, 0.25)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <span>{notice}</span>
          <button
            type="button"
            onClick={() => setNotice('')}
            style={{
              border: 'none',
              background: '#D9C7F7',
              color: '#24234A',
              borderRadius: 9999,
              padding: '2px 9px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Dismiss
          </button>
        </div>
      )}

      {view === 'login' ? (
        <LoginPage
          onLogin={handleLogin}
          onSwitchToSignup={() => {
            setNotice('');
            setView('signup');
          }}
          onForgotPassword={handleForgotPassword}
        />
      ) : (
        <SignupPage
          onSignup={handleSignup}
          onSwitchToLogin={() => {
            setNotice('');
            setView('login');
          }}
        />
      )}
    </div>
  );
}
