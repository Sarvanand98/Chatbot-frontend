import React, { useState } from 'react';
import { useSignInEmailPassword, useSignUpEmailPassword } from '@nhost/react';

export default function LoginSignupForm() {
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Login hook
  const {
    signInEmailPassword,
    isLoading: loginLoading,
    isSuccess: loginSuccess,
    isError: loginError,
    error: loginErrorObj
  } = useSignInEmailPassword();
  
  // Signup hook
  const {
    signUpEmailPassword,
    isLoading: signupLoading,
    isSuccess: signupSuccess,
    isError: signupError,
    error: signupErrorObj
  } = useSignUpEmailPassword();
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode === 'login') {
      signInEmailPassword(email, password);
    } else {
      signUpEmailPassword(email, password);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "0 auto", padding: 20 }}>
      <h2>{mode === 'login' ? 'Login' : 'Sign Up'}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          required
          onChange={e => setEmail(e.target.value)}
          style={{ display: "block", width: "100%", marginBottom: 10 }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          required
          onChange={e => setPassword(e.target.value)}
          style={{ display: "block", width: "100%", marginBottom: 10 }}
        />
        <button type="submit" disabled={loginLoading || signupLoading} style={{ width: "100%" }}>
          {mode === 'login'
            ? (loginLoading ? 'Logging in...' : 'Log In')
            : (signupLoading ? 'Signing up...' : 'Sign Up')}
        </button>
      </form>
      <div style={{ marginTop: 10 }}>
        {mode === 'login' ? (
          <>
            <span>Don't have an account?</span>
            <button onClick={() => setMode('signup')} style={{ marginLeft: 5 }}>Sign Up</button>
          </>
        ) : (
          <>
            <span>Already have an account?</span>
            <button onClick={() => setMode('login')} style={{ marginLeft: 5 }}>Log In</button>
          </>
        )}
      </div>
      <div style={{ color: "red", marginTop: 10 }}>
        {loginError && <p>Error: {loginErrorObj?.message}</p>}
        {signupError && <p>Error: {signupErrorObj?.message}</p>}
      </div>
      <div style={{ color: "green", marginTop: 10 }}>
        {loginSuccess && <p>Login successful!</p>}
        {signupSuccess && <p>Signup successful! Please check your email to verify your account.</p>}
      </div>
    </div>
  );
}