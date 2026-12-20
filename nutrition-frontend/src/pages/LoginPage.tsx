
import React, { useState } from 'react';
import Input from '../components/Input';
import Button from '../components/Button';
import GtaLoading from '../components/GtaLoading';
import { useAuth } from '../contexts/AuthContext';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [loading, setLoading] = useState(false);
  const { login,errorMessage,clearError } = useAuth();

  const [isClosing, setIsClosing] = useState(false);

  const closeModal = () => {
    setIsClosing(true);

    setTimeout(() => {
      clearError();
      setIsClosing(false);
    }, 300);
  };


  const submit = async () => {
    setLoading(true);

    try {
      await login(email, password);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page"
    
      style={{
        alignItems:"center",
        justifyContent:"center",
        display:"flex",
        flexDirection:"column",
        position:"fixed",
        inset:"0",
        margin:"auto",
        width:"min(420px, 94%)",
        height:"fit-content",
        maxHeight:"100vh",
        overflow:"auto",
        background:'#dbebd4',
        borderRadius:'3em',
        padding:"1em",
        boxShadow: "rgba(99, 99, 99, 0.2) 0px 2px 8px 0px",
      }}
    
    >
      <GtaLoading show={loading} text="SIGNING IN" />

      <div style={{
        alignItems:'center',
        display:'flex',
        justifyContent:'center',
        fontSize:"2em",
        fontWeight:'bolder',
        color:'#517540',
      }}>
      Nutrition
      <img
        src="/favicon.png"
        alt="App Logo"
        className="auth-logo"
        style={{ 
          width: '3em',
          height: '3em',
          userSelect: 'none',
          WebkitUserSelect: 'none',
          pointerEvents: 'none'
        }}
      />
      </div>
      
      <div
        className="signing-heading"
      >
      <h2
        style={{
          background:"#517540",
          padding:"0.3em",
          borderRadius:"0.3em",
          color:"white"
        }}
      >
        Login
      </h2>
      </div>
      <Input label="Email" value={email} onChange={setEmail} type="email" />
      <Input label="Password" value={password} onChange={setPassword} type="password" />
      <Button onClick={submit} variant="primary">{loading ? 'Logging in...' : 'Login'}</Button>
      <p>Need an account? <a href="/register">Register</a></p>

     {errorMessage && (
        <div className={`error-modal-overlay ${isClosing ? 'fade-out' : ''}`}>
          <div className={`error-modal ${isClosing ? 'fade-out' : ''}`}>

            <div className="explosion-flash" />
            <div className="shockwave" />

            <div className="glass-shards">
              {Array.from({ length: 12 }, (_, i) => (
                <span key={i} style={{ '--i': i } as React.CSSProperties} />
              ))}
            </div>

            <div className="modal-content">
              <div className="error-icon">!</div>
              <h3>ERROR: YOU MIGHT DIE</h3>
              <p>{errorMessage}</p>
              <button onClick={closeModal}>UNDERSTOOD</button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default LoginPage;