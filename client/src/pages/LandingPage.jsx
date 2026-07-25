import React from 'react';
import Navbar from '../components/landing/Navbar';
import HeroSection from '../components/landing/HeroSection';
import TrustBadges from '../components/landing/TrustBadges';
import FeaturesSection from '../components/landing/FeaturesSection';
import HowItWorks from '../components/landing/HowItWorks';
import WhyMediVault from '../components/landing/WhyMediVault';
import SecuritySection from '../components/landing/SecuritySection';
import CallToAction from '../components/landing/CallToAction';
import Footer from '../components/landing/Footer';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-200">
      <Navbar />
      <main>
        <HeroSection />
        <TrustBadges />
        <FeaturesSection />
        <HowItWorks />
        <WhyMediVault />
        <SecuritySection />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
};

export default LandingPage;
