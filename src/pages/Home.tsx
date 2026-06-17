import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Impact from '../components/Impact';
import About from '../components/About';
import Programs from '../components/Programs';
import AchievementsSection from '../components/AchievementsSection';
import Projects from '../components/Projects';
import MediaCoverage from '../components/MediaCoverage';
import Testimonials from '../components/Testimonials';
import Partners from '../components/Partners';
import CallToAction from '../components/CallToAction';
import ContactForm from '../components/ContactForm';
import Footer from '../components/Footer';
import Dashboard from '../components/Dashboard';
import { useAuth } from '../hooks/AuthContext';

export default function Home() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-white dark:bg-[#030712] transition-colors">
      <Navbar />
      <main>
        <Hero />
        <Impact />
        <Programs />
        <About />
        <AchievementsSection />
        <Projects />
        <MediaCoverage />
        <Testimonials />
        <Partners />
        <CallToAction />
        {!isAuthenticated && <ContactForm />}
      </main>
      <Footer />
    </div>
  );
}
