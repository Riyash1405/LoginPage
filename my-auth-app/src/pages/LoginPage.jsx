import React from "react";
import { useNavigate } from "react-router-dom";
import AuthForm from "../components/AuthForm";

const LoginPage = () => {
  const navigate = useNavigate();

  const handleLogin = (data, type) => {
    console.log(`Submitting ${type} data:`, data);
    alert(`Attempting login for ${data.email}`);

    navigate("/dashboard");
  };

  return (
    <div className="page-layout">
      <AuthForm formType="login" onSubmit={handleLogin} />
    </div>
  );
};

export default LoginPage;
