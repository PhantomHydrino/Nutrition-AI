import React, { useState } from 'react';
import Input from '../components/Input';
import Button from '../components/Button';
import GtaLoading from '../components/GtaLoading';
import { register } from '../api/auth';
import { useNavigate } from 'react-router-dom';

const RegisterPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submit = async () => {
    setLoading(true);
    try {
      await register(email, password);
      navigate('/login');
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
      <GtaLoading show={loading} text="CREATING CRIMINAL RECORD" />

      <div style={{
        alignItems:'center',
        display:'flex',
        justifyContent:'left',
        fontSize:"2em",
        fontWeight:'bolder',
        color:'#517540'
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
        Register
      </h2>
      </div>


      <Input label="Email" value={email} onChange={setEmail} type="email" />
      <Input label="Password" value={password} onChange={setPassword} type="password" />
      <Button onClick={submit} variant="primary">{loading ? 'Registering...' : 'Register'}</Button>
      <p>Already have an account? <a href="/login">Login</a></p>
    </div>
  );
};

export default RegisterPage;