import React, { useState, useEffect } from 'react';
import { Header } from '../Header';
import { Target, Users, Mail, TrendingUp, CheckCircle, ArrowRight, Play, Pause, BarChart3, Bot, Database } from 'lucide-react';

interface Lead {
  id: number;
  name: string;
  email: string;
  company: string;
  score: number;
  status: 'new' | 'contacted' | 'qualified' | 'converted';
  source: string;
}

const LeadGenerationDemo: React.FC = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [leads, setLeads] = useState<Lead[]>([
    { id: 1, name: 'Sarah Johnson', email: 'sarah@techcorp.com', company: 'TechCorp', score: 85, status: 'qualified', source: 'LinkedIn' },
    { id: 2, name: 'Mike Chen', email: 'mike@innovate.io', company: 'Innovate.io', score: 92, status: 'contacted', source: 'Website' },
  ]);
  const [stats, setStats] = useState({
    totalLeads: 247,
    qualifiedLeads: 89,
    conversionRate: 24,
    avgScore: 78
  });

  const sampleLeads = [
    { name: 'Emma Wilson', email: 'emma@startup.co', company: 'Startup Co', score: 88, source: 'Twitter' },
    { name: 'David Rodriguez', email: 'david@growth.com', company: 'Growth Inc', score: 76, source: 'Email Campaign' },
    { name: 'Lisa Park', email: 'lisa@scale.io', company: 'Scale.io', score: 94, source: 'Referral' },
    { name: 'James Miller', email: 'james@venture.net', company: 'Venture Net', score: 82, source: 'LinkedIn' },
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isRunning) {
      interval = setInterval(() => {
        if (sampleLeads.length > 0) {
          const randomLead = sampleLeads[Math.floor(Math.random() * sampleLeads.length)];
          const newLead: Lead = {
            id: leads.length + Math.random(),
            ...randomLead,
            status: 'new'
          };
          
          setLeads(prev => [newLead, ...prev.slice(0, 4)]);
          setStats(prev => ({
            totalLeads: prev.totalLeads + 1,
            qualifiedLeads: prev.qualifiedLeads + (randomLead.score > 80 ? 1 : 0),
            conversionRate: Math.min(prev.conversionRate + 0.1, 35),
            avgScore: Math.round((prev.avgScore + randomLead.score) / 2)
          }));
        }
      }, 3000);
    }

    return () => clearInterval(interval);
  }, [isRunning, leads.length]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-blue-100 text-blue-800';
      case 'contacted': return 'bg-yellow-100 text-yellow-800';
      case 'qualified': return 'bg-green-100 text-green-800';
      case 'converted': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-purple-200 overflow-hidden max-w-4xl mx-auto">
      {/* Demo Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold">Lead Generation Dashboard</h3>
            <p className="text-sm opacity-90">Real-time lead capture and scoring</p>
          </div>
          <button
            onClick={() => setIsRunning(!isRunning)}
            className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg flex items-center transition-colors"
          >
            {isRunning ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
            {isRunning ? 'Pause' : 'Start'} Demo
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="p-6 bg-gray-50">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <div className="text-2xl font-bold text-purple-600">{stats.totalLeads}</div>
            <div className="text-sm text-gray-600">Total Leads</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <div className="text-2xl font-bold text-green-600">{stats.qualifiedLeads}</div>
            <div className="text-sm text-gray-600">Qualified</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <div className="text-2xl font-bold text-blue-600">{stats.conversionRate}%</div>
            <div className="text-sm text-gray-600">Conversion</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <div className="text-2xl font-bold text-orange-600">{stats.avgScore}</div>
            <div className="text-sm text-gray-600">Avg Score</div>
          </div>
        </div>
      </div>

      {/* Leads Table */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-lg font-semibold text-gray-900">Recent Leads</h4>
          {isRunning && (
            <div className="flex items-center text-green-600">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2"></div>
              <span className="text-sm">Live capturing...</span>
            </div>
          )}
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-2 text-sm font-semibold text-gray-600">Contact</th>
                <th className="text-left py-2 text-sm font-semibold text-gray-600">Company</th>
                <th className="text-left py-2 text-sm font-semibold text-gray-600">Score</th>
                <th className="text-left py-2 text-sm font-semibold text-gray-600">Status</th>
                <th className="text-left py-2 text-sm font-semibold text-gray-600">Source</th>
              </tr>
            </thead>
            <tbody>
              {leads.slice(0, 5).map((lead) => (
                <tr key={lead.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3">
                    <div>
                      <div className="font-medium text-gray-900">{lead.name}</div>
                      <div className="text-sm text-gray-500">{lead.email}</div>
                    </div>
                  </td>
                  <td className="py-3 text-gray-700">{lead.company}</td>
                  <td className="py-3">
                    <span className={`font-semibold ${getScoreColor(lead.score)}`}>
                      {lead.score}
                    </span>
                  </td>
                  <td className="py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(lead.status)}`}>
                      {lead.status}
                    </span>
                  </td>
                  <td className="py-3 text-gray-600 text-sm">{lead.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Demo Controls */}
      <div className="p-4 bg-gray-50 border-t border-gray-200">
        <p className="text-sm text-gray-600 text-center">
          {isRunning ? 'Demo is running - new leads are being captured automatically' : 'Click "Start Demo" to see live lead generation in action'}
        </p>
      </div>
    </div>
  );
};

export const LeadGenerationPage: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      title: "Identify Prospects",
      description: "AI scans multiple channels to find potential customers",
      icon: <Users className="w-6 h-6" />
    },
    {
      title: "Score & Qualify",
      description: "Advanced algorithms score leads based on behavior and fit",
      icon: <BarChart3 className="w-6 h-6" />
    },
    {
      title: "Personalized Outreach",
      description: "Automated campaigns tailored to each prospect's interests",
      icon: <Mail className="w-6 h-6" />
    },
    {
      title: "Convert to Customers",
      description: "Nurture qualified leads through the sales funnel",
      icon: <TrendingUp className="w-6 h-6" />
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-12 px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-bold text-sm tracking-wider rounded-full mb-6">
              <Target className="w-4 h-4 mr-2" />
              LEAD GENERATION
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                Supercharge Your
              </span>
              <span className="block bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Sales Pipeline
              </span>
            </h1>
            
            <p className="text-xl text-purple-200 max-w-3xl mx-auto leading-relaxed mb-8">
              Automate your lead generation with AI-powered prospecting, intelligent scoring, and personalized outreach campaigns that convert prospects into customers.
            </p>
            
            <a href="/consultation" className="bg-gradient-to-r from-purple-500 via-pink-600 to-cyan-500 text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/30 transform hover:-translate-y-1 inline-block">
              Start Generating Leads
            </a>
          </div>
        </div>
      </section>

      {/* Interactive Demo Section */}
      <section className="py-12 px-6 md:px-12 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              <span className="bg-gradient-to-r from-purple-600 to-cyan-600 bg-clip-text text-transparent">
                Live Lead Generation
              </span>
              <span className="block text-slate-700">Dashboard Demo</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              See how our AI identifies, scores, and captures high-quality leads in real-time
            </p>
          </div>
          
          <LeadGenerationDemo />
        </div>
      </section>

      {/* Process Section */}
      <section className="py-12 px-6 md:px-12 lg:px-20 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              How It Works
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Our 4-step automated lead generation process
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`p-6 rounded-2xl transition-all duration-500 cursor-pointer ${
                  activeStep === index
                    ? 'bg-gradient-to-r from-purple-500 to-cyan-500 text-white shadow-2xl transform scale-105'
                    : 'bg-white text-slate-700 hover:shadow-lg'
                }`}
                onClick={() => setActiveStep(index)}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                  activeStep === index ? 'bg-white/20' : 'bg-purple-100'
                }`}>
                  <div className={activeStep === index ? 'text-white' : 'text-purple-600'}>
                    {step.icon}
                  </div>
                </div>
                <div className={`text-lg font-bold mb-2 ${
                  activeStep === index ? 'text-white' : 'text-purple-600'
                }`}>
                  Step {index + 1}
                </div>
                <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                <p className="text-sm opacity-90">{step.description}</p>
              </div>
            ))}
          </div>

          {/* Features Grid */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">
              Powerful Lead Generation Features
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  title: 'AI-Powered Prospecting',
                  description: 'Automatically identify high-quality prospects across multiple channels and platforms'
                },
                {
                  title: 'Intelligent Lead Scoring',
                  description: 'Advanced algorithms score leads based on behavior, demographics, and engagement'
                },
                {
                  title: 'Personalized Campaigns',
                  description: 'Create targeted email and SMS campaigns tailored to each prospect\'s interests'
                },
                {
                  title: 'Multi-Channel Tracking',
                  description: 'Track prospect behavior across website, social media, and email interactions'
                },
                {
                  title: 'CRM Integration',
                  description: 'Seamlessly sync leads with your existing CRM and sales tools'
                },
                {
                  title: 'Real-Time Analytics',
                  description: 'Monitor campaign performance and lead quality with detailed reporting'
                }
              ].map((feature, index) => (
                <div key={index} className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-green-500 mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-slate-900 mb-2">{feature.title}</h4>
                    <p className="text-slate-600">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 px-6 md:px-12 lg:px-20 bg-gradient-to-r from-purple-600 to-cyan-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to 10x Your Lead Generation?
          </h2>
          <p className="text-xl text-purple-100 mb-8">
            Start capturing high-quality leads automatically with our AI-powered system
          </p>
          <a href="/consultation" className="bg-white text-purple-600 font-bold py-4 px-8 rounded-2xl transition-all duration-300 hover:shadow-2xl transform hover:-translate-y-1 inline-flex items-center">
            Get Free Consultation
            <ArrowRight className="ml-2 w-5 h-5" />
          </a>
          
          {/* Other Services Links */}
          <div className="mt-12 pt-8 border-t border-purple-300/30">
            <h3 className="text-xl font-bold text-white mb-6 text-center">
              Explore Our Other Services
            </h3>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/services/ai-customer-support" className="bg-white/10 backdrop-blur-sm text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 hover:bg-white/20 hover:shadow-lg transform hover:-translate-y-1 inline-flex items-center justify-center">
                <Bot className="mr-2 w-4 h-4" />
                AI Customer Support
              </a>
              <a href="/services/crm-integration" className="bg-white/10 backdrop-blur-sm text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 hover:bg-white/20 hover:shadow-lg transform hover:-translate-y-1 inline-flex items-center justify-center">
                <Database className="mr-2 w-4 h-4" />
                CRM Integration
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};