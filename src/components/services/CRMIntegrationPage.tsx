import React, { useState, useEffect } from 'react';
import { Header } from '../Header';
import { Database, Zap, BarChart3, Users, CheckCircle, ArrowRight, RefreshCw, Activity, Bot, Target } from 'lucide-react';

interface DataSync {
  id: number;
  source: string;
  destination: string;
  records: number;
  status: 'syncing' | 'completed' | 'pending';
  lastSync: string;
}

interface Integration {
  name: string;
  logo: string;
  status: 'connected' | 'pending' | 'error';
  records: number;
}

const CRMIntegrationDemo: React.FC = () => {
  const [syncs, setSyncs] = useState<DataSync[]>([
    { id: 1, source: 'Website Forms', destination: 'Salesforce', records: 1247, status: 'completed', lastSync: '2 min ago' },
    { id: 2, source: 'Email Campaigns', destination: 'HubSpot', records: 892, status: 'syncing', lastSync: 'Now' },
    { id: 3, source: 'Social Media', destination: 'Pipedrive', records: 456, status: 'pending', lastSync: '5 min ago' },
  ]);

  const [integrations] = useState<Integration[]>([
    { name: 'Salesforce', logo: '🏢', status: 'connected', records: 15420 },
    { name: 'HubSpot', logo: '🎯', status: 'connected', records: 8930 },
    { name: 'Pipedrive', logo: '📊', status: 'connected', records: 5670 },
    { name: 'Mailchimp', logo: '📧', status: 'pending', records: 0 },
    { name: 'Slack', logo: '💬', status: 'connected', records: 234 },
    { name: 'Zapier', logo: '⚡', status: 'connected', records: 1890 },
  ]);

  const [isAutoSync, setIsAutoSync] = useState(true);
  const [totalRecords, setTotalRecords] = useState(32456);

  useEffect(() => {
    if (isAutoSync) {
      const interval = setInterval(() => {
        setSyncs(prev => prev.map(sync => {
          if (sync.status === 'syncing') {
            return { ...sync, records: sync.records + Math.floor(Math.random() * 10) };
          }
          if (sync.status === 'pending' && Math.random() > 0.7) {
            return { ...sync, status: 'syncing', lastSync: 'Now' };
          }
          if (sync.status === 'syncing' && Math.random() > 0.8) {
            return { ...sync, status: 'completed', lastSync: 'Just now' };
          }
          return sync;
        }));
        
        setTotalRecords(prev => prev + Math.floor(Math.random() * 5));
      }, 2000);

      return () => clearInterval(interval);
    }
  }, [isAutoSync]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'syncing': return 'text-blue-600 bg-blue-100';
      case 'completed': return 'text-green-600 bg-green-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'error': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getIntegrationStatus = (status: string) => {
    switch (status) {
      case 'connected': return 'text-green-600 bg-green-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'error': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-purple-200 overflow-hidden max-w-6xl mx-auto">
      {/* Demo Header */}
      <div className="bg-gradient-to-r from-cyan-600 to-purple-600 p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold">CRM Integration Dashboard</h3>
            <p className="text-sm opacity-90">Real-time data synchronization across platforms</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <span className="text-sm mr-2">Auto-sync:</span>
              <button
                onClick={() => setIsAutoSync(!isAutoSync)}
                className={`w-12 h-6 rounded-full transition-colors ${
                  isAutoSync ? 'bg-green-500' : 'bg-gray-400'
                }`}
              >
                <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                  isAutoSync ? 'translate-x-6' : 'translate-x-1'
                }`}></div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="p-6 bg-gray-50">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <div className="text-2xl font-bold text-cyan-600">{totalRecords.toLocaleString()}</div>
            <div className="text-sm text-gray-600">Total Records</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <div className="text-2xl font-bold text-green-600">
              {integrations.filter(i => i.status === 'connected').length}
            </div>
            <div className="text-sm text-gray-600">Active Integrations</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <div className="text-2xl font-bold text-blue-600">
              {syncs.filter(s => s.status === 'syncing').length}
            </div>
            <div className="text-sm text-gray-600">Syncing Now</div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <div className="text-2xl font-bold text-purple-600">99.9%</div>
            <div className="text-sm text-gray-600">Uptime</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
        {/* Active Syncs */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-lg font-semibold text-gray-900">Active Data Syncs</h4>
            {isAutoSync && (
              <div className="flex items-center text-green-600">
                <Activity className="w-4 h-4 mr-1 animate-pulse" />
                <span className="text-sm">Live</span>
              </div>
            )}
          </div>
          
          <div className="space-y-3">
            {syncs.map((sync) => (
              <div key={sync.id} className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center">
                    <div className="text-sm font-medium text-gray-900">
                      {sync.source} → {sync.destination}
                    </div>
                    {sync.status === 'syncing' && (
                      <RefreshCw className="w-4 h-4 ml-2 animate-spin text-blue-600" />
                    )}
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(sync.status)}`}>
                    {sync.status}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>{sync.records.toLocaleString()} records</span>
                  <span>Last sync: {sync.lastSync}</span>
                </div>
                {sync.status === 'syncing' && (
                  <div className="mt-2">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full animate-pulse" style={{ width: '65%' }}></div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Connected Integrations */}
        <div>
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Connected Platforms</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {integrations.map((integration, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-lg p-3">
                <div className="flex items-center justify-between mb-2 min-h-[2rem]">
                  <div className="flex items-center min-w-0 flex-1">
                    <span className="text-lg mr-2 flex-shrink-0">{integration.logo}</span>
                    <span className="font-medium text-gray-900 text-sm truncate">{integration.name}</span>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium flex-shrink-0 ml-2 ${getIntegrationStatus(integration.status)}`}>
                    {integration.status}
                  </span>
                </div>
                <div className="text-xs text-gray-600">
                  {integration.records > 0 ? `${integration.records.toLocaleString()} records` : 'Not connected'}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Demo Controls */}
      <div className="p-4 bg-gray-50 border-t border-gray-200">
        <p className="text-sm text-gray-600 text-center">
          {isAutoSync ? 'Auto-sync is enabled - data is being synchronized in real-time' : 'Auto-sync is disabled - toggle to see live synchronization'}
        </p>
      </div>
    </div>
  );
};

export const CRMIntegrationPage: React.FC = () => {
  const [activeIntegration, setActiveIntegration] = useState(0);

  const integrations = [
    {
      name: 'Salesforce',
      description: 'Complete CRM integration with lead management and opportunity tracking',
      features: ['Lead sync', 'Opportunity management', 'Custom fields', 'Workflow automation']
    },
    {
      name: 'HubSpot',
      description: 'Marketing automation and customer relationship management platform',
      features: ['Contact sync', 'Email campaigns', 'Deal tracking', 'Analytics integration']
    },
    {
      name: 'Pipedrive',
      description: 'Sales-focused CRM with pipeline management and activity tracking',
      features: ['Pipeline sync', 'Activity logging', 'Deal management', 'Reporting']
    },
    {
      name: 'Mailchimp',
      description: 'Email marketing platform with audience management and campaign tracking',
      features: ['Audience sync', 'Campaign data', 'Segmentation', 'Performance metrics']
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIntegration((prev) => (prev + 1) % integrations.length);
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
            <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold text-sm tracking-wider rounded-full mb-6">
              <Database className="w-4 h-4 mr-2" />
              CRM INTEGRATION
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Unify Your
              </span>
              <span className="block bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Business Systems
              </span>
            </h1>
            
            <p className="text-xl text-purple-200 max-w-3xl mx-auto leading-relaxed mb-8">
              Seamlessly integrate all your business tools and platforms. Sync customer data, automate workflows, and gain actionable insights from unified business intelligence.
            </p>
            
            <a href="/consultation" className="bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-500 text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/30 transform hover:-translate-y-1 inline-block">
              Integrate Your Systems
            </a>
          </div>
        </div>
      </section>

      {/* Interactive Demo Section */}
      <section className="py-12 px-6 md:px-12 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              <span className="bg-gradient-to-r from-cyan-600 to-purple-600 bg-clip-text text-transparent">
                Live Integration
              </span>
              <span className="block text-slate-700">Dashboard Demo</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              See how our platform synchronizes data across all your business systems in real-time
            </p>
          </div>
          
          <CRMIntegrationDemo />
        </div>
      </section>

      {/* Integrations Showcase */}
      <section className="py-12 px-6 md:px-12 lg:px-20 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Popular Integrations
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Connect with 500+ business tools and platforms
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {integrations.map((integration, index) => (
              <div
                key={index}
                className={`p-6 rounded-2xl transition-all duration-500 cursor-pointer ${
                  activeIntegration === index
                    ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-2xl transform scale-105'
                    : 'bg-white text-slate-700 hover:shadow-lg'
                }`}
                onClick={() => setActiveIntegration(index)}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                  activeIntegration === index ? 'bg-white/20' : 'bg-cyan-100'
                }`}>
                  <Database className={`w-6 h-6 ${activeIntegration === index ? 'text-white' : 'text-cyan-600'}`} />
                </div>
                <h3 className="text-lg font-bold mb-2">{integration.name}</h3>
                <p className="text-sm opacity-90 mb-4">{integration.description}</p>
                <div className="space-y-1">
                  {integration.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center text-xs">
                      <CheckCircle className="w-3 h-3 mr-2 flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Benefits Grid */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">
              Integration Benefits
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: <Zap className="w-6 h-6" />,
                  title: 'Real-Time Sync',
                  description: 'Instant data synchronization across all connected platforms'
                },
                {
                  icon: <BarChart3 className="w-6 h-6" />,
                  title: 'Unified Analytics',
                  description: 'Comprehensive reporting and insights from all your data sources'
                },
                {
                  icon: <Users className="w-6 h-6" />,
                  title: 'Customer 360°',
                  description: 'Complete customer view across all touchpoints and interactions'
                },
                {
                  icon: <RefreshCw className="w-6 h-6" />,
                  title: 'Automated Workflows',
                  description: 'Trigger actions across platforms based on customer behavior'
                },
                {
                  icon: <Database className="w-6 h-6" />,
                  title: 'Data Consistency',
                  description: 'Ensure data accuracy and consistency across all systems'
                },
                {
                  icon: <Activity className="w-6 h-6" />,
                  title: 'Performance Monitoring',
                  description: 'Track integration health and performance in real-time'
                }
              ].map((benefit, index) => (
                <div key={index} className="text-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-purple-500 text-white rounded-xl flex items-center justify-center mx-auto mb-4">
                    {benefit.icon}
                  </div>
                  <h4 className="font-bold text-slate-900 mb-2">{benefit.title}</h4>
                  <p className="text-slate-600 text-sm">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 px-6 md:px-12 lg:px-20 bg-gradient-to-r from-cyan-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Unify Your Business Systems?
          </h2>
          <p className="text-xl text-cyan-100 mb-8">
            Connect all your tools and platforms with seamless CRM integration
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
              <a href="/services/lead-generation" className="bg-white/10 backdrop-blur-sm text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 hover:bg-white/20 hover:shadow-lg transform hover:-translate-y-1 inline-flex items-center justify-center">
                <Target className="mr-2 w-4 h-4" />
                Lead Generation
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};