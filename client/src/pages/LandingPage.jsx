import React from 'react';
import Navbar from '../components/landing/Navbar';
import HeroSection from '../components/landing/HeroSection';
import TrustedEcosystem from '../components/landing/TrustedEcosystem';
import ProblemSolution from '../components/landing/ProblemSolution';
import FeaturesGrid from '../components/landing/FeaturesGrid';
import DashboardShowcase from '../components/landing/DashboardShowcase';
import HowItWorks from '../components/landing/HowItWorks';
import WhyChoose from '../components/landing/WhyChoose';
import SecurityPrivacy from '../components/landing/SecurityPrivacy';
import EmergencyCardHighlight from '../components/landing/EmergencyCardHighlight';
import Testimonials from '../components/landing/Testimonials';
import FAQAccordion from '../components/landing/FAQAccordion';
import CTASection from '../components/landing/CTASection';
import PremiumFooter from '../components/landing/PremiumFooter';

const LandingPage = () => {
  return (
    <div className="font-sans antialiased text-slate-900 bg-white selection:bg-blue-200 selection:text-blue-900 overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <TrustedEcosystem />
      <ProblemSolution />
      <FeaturesGrid />
      <DashboardShowcase />
      <HowItWorks />
      <WhyChoose />
      <SecurityPrivacy />
      <EmergencyCardHighlight />
      <Testimonials />
      <FAQAccordion />
      <CTASection />
      <PremiumFooter />
    </div>
  );
};

export default LandingPage;
