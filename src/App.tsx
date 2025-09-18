import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Footer } from './components/Footer';
import { ConsultationForm } from './components/ConsultationForm';
import { AICustomerSupportPage } from './components/services/AICustomerSupportPage';
import { LeadGenerationPage } from './components/services/LeadGenerationPage';
import { CRMIntegrationPage } from './components/services/CRMIntegrationPage';

function HomePage() {
  return (
    <div className="min-h-screen bg-paper text-ink relative z-10">
      <Header />
      <Hero />
      <Services />
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/consultation" element={<ConsultationForm />} />
        <Route path="/services/ai-customer-support" element={<AICustomerSupportPage />} />
        <Route path="/services/lead-generation" element={<LeadGenerationPage />} />
        <Route path="/services/crm-integration" element={<CRMIntegrationPage />} />
      </Routes>
    </Router>
  );
}

export default App;