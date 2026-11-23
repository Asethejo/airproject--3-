import React from 'react';
import Navbar from '../components/landing/Navbar';
import Hero from '../components/landing/Hero';
import SocialProof from '../components/landing/SocialProof';
import Problem from '../components/landing/Problem';
import WhyPrediction from '../components/landing/WhyPrediction';
import Showcase from '../components/landing/Showcase';
import Features from '../components/landing/Features';
import LiveDemo from '../components/landing/LiveDemo';
import Action from '../components/landing/Action';
import CTA from '../components/landing/CTA';
import Footer from '../components/landing/Footer';
import '../styles/landing.css';

export default function LandingPage() {
  return (
    <div className="landing-page selection:bg-blue-500/30">
      <Navbar />
      <Hero />
      <SocialProof />
      <Problem />
      <WhyPrediction />
      <Showcase />
      <Features />
      <LiveDemo />
      <Action />
      <CTA />
      <Footer />
    </div>
  );
}
