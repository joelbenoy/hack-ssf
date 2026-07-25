import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../components/auth/AuthLayout';
import LoginForm from '../components/auth/LoginForm';
import SocialLogin from '../components/auth/SocialLogin';
import DemoLoginCard from '../components/auth/DemoLoginCard';
import { motion } from 'framer-motion';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleFillDemo = (demoEmail, demoPassword) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
  };

  return (
    <AuthLayout 
      title="Welcome Back 👋" 
      subtitle="Securely access your healthcare records anytime, anywhere."
    >
      <div className="flex flex-col h-full justify-center">
        <LoginForm 
          email={email} 
          password={password} 
          setEmail={setEmail} 
          setPassword={setPassword} 
        />
        
        <SocialLogin type="login" />
        
        <DemoLoginCard onFillDemo={handleFillDemo} />

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-8 text-center"
        >
          <p className="text-sm font-medium text-slate-500">
            Don't have an account?{' '}
            <Link 
              to="/register" 
              className="relative font-bold text-blue-600 hover:text-blue-700 transition-colors group inline-block"
            >
              Create Account
              <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full"></span>
            </Link>
          </p>
        </motion.div>
      </div>
    </AuthLayout>
  );
};

export default Login;
