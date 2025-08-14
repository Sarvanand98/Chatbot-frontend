import React, { useState } from 'react';
import { useSignUpEmailPassword } from '@nhost/react';
import { Link, useNavigate } from 'react-router-dom';

const SignUp = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { signUpEmailPassword, isLoading, isSuccess, error } = useSignUpEmailPassword();
  const navigate = useNavigate();

  const handleSignUp = async (e) => {
    e.preventDefault();
    await signUpEmailPassword(email, password);
    if (isSuccess) navigate('/chats');
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-8 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-center">Sign Up</h2>
      <form onSubmit={handleSignUp} className="flex flex-col gap-4">
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="Email"
          required
          className="px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <input
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="Password"
          required
          className="px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
        >
          {isLoading ? 'Signing Up...' : 'Sign Up'}
        </button>
      </form>
      {error && <p className="text-red-500 mt-2">{error.message}</p>}
      <p className="mt-4 text-center">
        Already have an account? <Link to="/signin" className="text-blue-500 hover:underline">Sign In</Link>
      </p>
    </div>
  );
};

export default SignUp;