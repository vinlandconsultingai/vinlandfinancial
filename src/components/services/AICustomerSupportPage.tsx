import React, { useState, useEffect } from 'react';
import { Header } from '../Header';
import { Bot, MessageCircle, Clock, Users, Zap, CheckCircle, ArrowRight, Send, User, Target, Database } from 'lucide-react';

interface ChatMessage {
  id: number;
  sender: 'user' | 'ai';
  message: string;
  timestamp: string;
}

const ChatDemo: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      sender: 'ai',
      message: 'Hello! I\'m your AI customer support assistant. How can I help you today?',
      timestamp: '2:34 PM'
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const predefinedResponses: { [key: string]: string } = {
    'hello': 'Hi there! I\'m here to help you with any questions about our services.',
    'pricing': 'Our AI Customer Support starts at $299/month. This includes 24/7 support, unlimited conversations, and integration with your existing systems.',
    'features': 'Our AI support includes: instant responses, sentiment analysis, ticket routing, multi-language support, and seamless handoff to human agents.',
    'demo': 'You\'re currently experiencing our AI in action! I can handle customer inquiries, process requests, and escalate complex issues to human agents.',
    'integration': 'We integrate with popular platforms like Zendesk, Intercom, Salesforce, and custom APIs. Setup typically takes 24-48 hours.',
    'default': 'That\'s a great question! Our AI can handle complex inquiries like this. For detailed information, I\'d be happy to connect you with our sales team.'
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage: ChatMessage = {
      id: messages.length + 1,
      sender: 'user',
      message: inputMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const lowerMessage = inputMessage.toLowerCase();
      let response = predefinedResponses.default;

      for (const [key, value] of Object.entries(predefinedResponses)) {
        if (lowerMessage.includes(key)) {
          response = value;
          break;
        }
      }

      const aiMessage: ChatMessage = {
        id: messages.length + 2,
        sender: 'ai',
        message: response,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const quickQuestions = [
    'What are your pricing options?',
    'How does the integration work?',
    'Can you show me the features?',
    'Tell me about this demo'
  ];

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-purple-200 overflow-hidden max-w-2xl mx-auto">
      {/* Chat Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-4 text-white">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mr-3">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold">AI Customer Support</h3>
            <p className="text-sm opacity-90">Online • Responds instantly</p>
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="h-96 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
              msg.sender === 'user' 
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white' 
                : 'bg-gray-100 text-gray-800'
            }`}>
              <p className="text-sm">{msg.message}</p>
              <p className={`text-xs mt-1 ${msg.sender === 'user' ? 'text-white/70' : 'text-gray-500'}`}>
                {msg.timestamp}
              </p>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-gray-100 px-4 py-2 rounded-2xl">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Quick Questions */}
      <div className="px-4 py-2 border-t border-gray-200">
        <p className="text-xs text-gray-500 mb-2">Try asking:</p>
        <div className="flex flex-wrap gap-2">
          {quickQuestions.map((question, index) => (
            <button
              key={index}
              onClick={() => setInputMessage(question)}
              className="text-xs bg-purple-100 text-purple-700 px-3 py-1 rounded-full hover:bg-purple-200 transition-colors"
            >
              {question}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Input */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex space-x-2">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Type your message..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <button
            onClick={handleSendMessage}
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-2 rounded-full hover:shadow-lg transition-all"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export const AICustomerSupportPage: React.FC = () => {
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      icon: <Clock className="w-6 h-6" />,
      title: "24/7 Availability",
      description: "Never miss a customer inquiry with round-the-clock AI support"
    },
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: "Instant Responses",
      description: "Provide immediate answers to common questions and requests"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Smart Escalation",
      description: "Seamlessly transfer complex issues to human agents"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Multi-Channel",
      description: "Support customers across chat, email, and phone channels"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % features.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-12 px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold text-sm tracking-wider rounded-full mb-6">
              <Bot className="w-4 h-4 mr-2" />
              AI CUSTOMER SUPPORT
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Never Miss A
              </span>
              <span className="block bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Customer Again
              </span>
            </h1>
            
            <p className="text-xl text-purple-200 max-w-3xl mx-auto leading-relaxed mb-8">
              Transform your customer service with AI-powered automation that provides instant, intelligent responses 24/7 while seamlessly escalating complex issues to human agents.
            </p>
            
            <a href="/consultation" className="bg-gradient-to-r from-pink-500 via-purple-600 to-cyan-500 text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/30 transform hover:-translate-y-1 inline-block">
              Get Started Today
            </a>
          </div>
        </div>
      </section>

      {/* Interactive Demo Section */}
      <section className="py-12 px-6 md:px-12 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Try Our AI Support
              </span>
              <span className="block text-slate-700">Live Demo</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Experience our AI customer support in action. Ask questions about pricing, features, or anything else!
            </p>
          </div>
          
          <ChatDemo />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 px-6 md:px-12 lg:px-20 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Powerful Features
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Everything you need to provide exceptional customer support
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`p-6 rounded-2xl transition-all duration-300 cursor-pointer ${
                  activeFeature === index
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-2xl transform scale-105'
                    : 'bg-white text-slate-700 hover:shadow-lg'
                }`}
                onClick={() => setActiveFeature(index)}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                  activeFeature === index ? 'bg-white/20' : 'bg-purple-100'
                }`}>
                  <div className={activeFeature === index ? 'text-white' : 'text-purple-600'}>
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                <p className="text-sm opacity-90">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Benefits List */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">
              What You Get
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                'Instant response to customer inquiries',
                'Intelligent ticket routing and prioritization',
                'Multi-language support capabilities',
                'Real-time sentiment analysis',
                'Seamless handoff to human agents',
                'Integration with existing CRM systems',
                'Detailed analytics and reporting',
                'Custom knowledge base training'
              ].map((benefit, index) => (
                <div key={index} className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-slate-700">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 px-6 md:px-12 lg:px-20 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Transform Your Customer Support?
          </h2>
          <p className="text-xl text-purple-100 mb-8">
            Get started with our AI customer support solution today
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
              <a href="/services/lead-generation" className="bg-white/10 backdrop-blur-sm text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 hover:bg-white/20 hover:shadow-lg transform hover:-translate-y-1 inline-flex items-center justify-center">
                <Target className="mr-2 w-4 h-4" />
                Lead Generation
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