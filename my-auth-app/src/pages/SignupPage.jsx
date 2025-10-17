import React from 'react';
import AuthForm from '../components/AuthForm';

const SignupPage = () => {
  const handleSignup = (data, type) => {
    console.log(`Submitting ${type} data:`, data);
    // ➡️ Integrate your actual API call here
    alert(`Attempting signup for ${data.email}`);
  };

  return (
    <div className="page-layout">
      <AuthForm formType="signup" onSubmit={handleSignup} />
    </div>
  );
};

export default SignupPage;