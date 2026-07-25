import React from 'react';
import AuthLayout from '../components/auth/AuthLayout';
import RegisterForm from '../components/auth/RegisterForm';
import SocialLogin from '../components/auth/SocialLogin';

const Register = () => {
  return (
    <AuthLayout 
      title="Create Account" 
      subtitle="Join thousands of patients securing their medical data."
    >
      <SocialLogin type="register" />
      
      <div className="relative flex items-center justify-center mt-6 mb-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-slate-200"></div>
        </div>
        <div className="relative bg-white px-4 text-sm font-medium text-slate-500">
          Or register with email
        </div>
      </div>

      <RegisterForm />
    </AuthLayout>
  );
};

export default Register;
