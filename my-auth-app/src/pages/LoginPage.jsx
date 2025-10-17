import React from 'react';
import AuthForm from '../components/AuthForm';

const LoginPage = () => {
  const handleLogin = (data, type) => {
    console.log(`Submitting ${type} data:`, data);
    // ➡️ Integrate your actual API call here (e.g., fetch, axios)
    alert(`Attempting login for ${data.email}`);
  };

  return (
    <div className="page-layout">
      <AuthForm formType="login" onSubmit={handleLogin} />
    </div>
  );
};

export default LoginPage;