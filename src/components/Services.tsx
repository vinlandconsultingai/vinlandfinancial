import React, { useState, useEffect, useRef } from 'react';
import { Bot, Users, Database, ArrowRight, CheckCircle, Zap, Clock, Target, Mail, Phone, MapPin, Sparkles } from 'lucide-react';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  benefits: string[];
  delay: number;
  accentColor: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description, benefits, delay, accentColor }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={cardRef}
      className={`group relative bg-white rounded-3xl shadow-lg border border-gray-100 p-8 transition-all duration-700 transform ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
      } ${isHovered ? 'scale-105' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Neon Border Effect */}
      <div className={`absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${accentColor} blur-sm`}></div>
      <div className="absolute inset-[1px] bg-white rounded-3xl"></div>
      
      <div className="relative z-10">
        {/* Animated Icon */}
        <div className={`flex items-center justify-center w-12 h-12 rounded-xl mb-4 transition-all duration-500 group-hover:scale-110 ${accentColor.replace('shadow-', 'bg-').replace('/50', '')}`}>
          <div className="text-white transition-transform duration-300 group-hover:rotate-12">
            {icon}
          </div>
        </div>

        {/* Service Title */}
        <h3 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-3 transition-colors duration-300 group-hover:from-pink-600 group-hover:to-cyan-600 drop-shadow-sm">
          {title}
        </h3>

        {/* Description */}
        <p className="bg-gradient-to-r from-slate-600 to-purple-600 bg-clip-text text-transparent leading-relaxed mb-4 text-sm font-semibold drop-shadow-sm">
          {description}
        </p>

        {/* Benefits List */}
        <ul className="space-y-2 mb-6">
          {benefits.map((benefit, index) => (
            <li
              key={index}
              className={`flex items-center transition-all duration-500 delay-${index * 100} ${
                isVisible ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'
              }`}
            >
              <div className="w-4 h-4 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                <CheckCircle className="w-3 h-3 text-white" />
              </div>
              <span className="bg-gradient-to-r from-purple-700 to-pink-700 bg-clip-text text-transparent font-bold drop-shadow-sm text-sm">{benefit}</span>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <a href={`/services/${title.toLowerCase().replace(/\s+/g, '-').replace('ai-customer-support', 'ai-customer-support').replace('lead-generation', 'lead-generation').replace('crm-integration', 'crm-integration')}`} className="w-full bg-gradient-to-r from-slate-900 to-slate-800 text-white font-bold py-3 px-4 rounded-xl transition-all duration-300 hover:from-pink-600 hover:to-purple-600 hover:shadow-2xl hover:shadow-purple-500/25 transform hover:-translate-y-1 group/btn inline-block text-center text-sm">
          <span className="flex items-center justify-center">
            Learn More
            <ArrowRight className="ml-2 w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
          </span>
        </a>
      </div>
    </div>
  );
};

const AnimatedCounter: React.FC<{ value: number; suffix: string; label: string; delay: number; color: string }> = ({
  value,
  suffix,
  label,
  delay,
  color
}) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const counterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
        }
      },
      { threshold: 0.5 }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => observer.disconnect();
  }, [delay]);

  useEffect(() => {
    if (isVisible) {
      const duration = 2000;
      const steps = 60;
      const increment = value / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [isVisible, value]);

  return (
    <div ref={counterRef} className="text-center group">
      <div className={`text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r ${color} bg-clip-text text-transparent transition-transform duration-300 group-hover:scale-110`}>
        {count}{suffix}
      </div>
      <div className="text-slate-600 font-semibold text-sm">{label}</div>
    </div>
  );
};

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setFormData({ name: '', email: '', company: '', message: '' });
    alert('Thank you for your message! We\'ll get back to you soon.');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-bold text-slate-700 mb-3 tracking-wide">
            FULL NAME
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-6 py-4 border-2 border-slate-200 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-lg font-medium"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-bold text-slate-700 mb-3 tracking-wide">
            EMAIL ADDRESS
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-6 py-4 border-2 border-slate-200 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-lg font-medium"
          />
        </div>
      </div>
      
      <div>
        <label htmlFor="company" className="block text-sm font-bold text-slate-700 mb-3 tracking-wide">
          COMPANY NAME
        </label>
        <input
          type="text"
          id="company"
          name="company"
          value={formData.company}
          onChange={handleChange}
          className="w-full px-6 py-4 border-2 border-slate-200 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-lg font-medium"
        />
      </div>
      
      <div>
        <label htmlFor="message" className="block text-sm font-bold text-slate-700 mb-3 tracking-wide">
          MESSAGE
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={5}
          required
          className="w-full px-6 py-4 border-2 border-slate-200 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 resize-none text-lg font-medium"
        />
      </div>
      
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-gradient-to-r from-pink-500 via-purple-600 to-cyan-500 text-white font-bold py-5 px-8 rounded-2xl transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/30 transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none text-lg tracking-wide"
      >
        {isSubmitting ? (
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
            SENDING MESSAGE...
          </div>
        ) : (
          <span className="flex items-center justify-center">
            <Sparkles className="mr-2 w-5 h-5" />
            SEND MESSAGE
          </span>
        )}
      </button>
    </form>
  );
};

export const Services: React.FC = () => {
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHeroVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const services = [
    {
      icon: <Bot size={36} />,
      title: "ai-customer-support",
      description: "Transform your customer service with intelligent automation. Our AI-powered solutions provide 24/7 support, instant responses, and seamless escalation to human agents when needed.",
      benefits: [
        "24/7 automated customer assistance",
        "Intelligent ticket routing and prioritization",
        "Multi-channel support (chat, email, phone)",
        "Real-time sentiment analysis and response optimization"
      ],
      accentColor: "shadow-pink-500/50 bg-gradient-to-r from-pink-500 to-purple-600",
      textShadow: "drop-shadow-lg"
    },
    {
      icon: <Target size={36} />,
      title: "lead-generation",
      description: "Supercharge your sales pipeline with automated lead generation and nurturing. Identify high-quality prospects, engage them with personalized campaigns, and convert them into customers.",
      benefits: [
        "Automated prospect identification and scoring",
        "Personalized email and SMS campaigns",
        "Behavioral tracking and engagement analytics",
        "Seamless CRM integration and lead handoff"
      ],
      accentColor: "shadow-purple-500/50 bg-gradient-to-r from-purple-500 to-cyan-500",
      textShadow: "drop-shadow-lg"
    },
    {
      icon: <Database size={36} />,
      title: "crm-integration",
      description: "Unify your business systems with seamless CRM integration. Sync customer data across platforms, automate workflows, and gain actionable insights from your customer interactions.",
      benefits: [
        "Real-time data synchronization across platforms",
        "Custom workflow automation and triggers",
        "Advanced analytics and reporting dashboards",
        "API integrations with 500+ business tools"
      ],
      accentColor: "shadow-cyan-500/50 bg-gradient-to-r from-cyan-500 to-pink-500",
      textShadow: "drop-shadow-lg"
    }
  ];

  return (
    <div className="bg-gradient-to-br from-slate-50 via-white to-slate-50">
      {/* Hero Section */}
      <section className="py-8 md:py-12 px-6 md:px-12 lg:px-20 relative overflow-hidden">
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-4 h-4 bg-pink-500 rounded-full animate-bounce opacity-30"></div>
        <div className="absolute top-40 right-20 w-2 h-2 bg-cyan-400 rounded-full animate-ping opacity-40"></div>
        <div className="absolute bottom-32 left-1/4 w-3 h-3 bg-purple-500 rounded-full animate-pulse opacity-50"></div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className={`transition-all duration-1000 ${heroVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            {/* Retro Badge */}
            <div className="inline-flex items-center px-6 py-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold text-xs tracking-widest rounded-full mb-4 shadow-lg">
              <Zap className="w-4 h-4 mr-2" />
              AUTOMATION SOLUTIONS
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4 leading-tight">
              <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 bg-clip-text text-transparent">
                Automate Your
              </span>
              <span className="block bg-gradient-to-r from-cyan-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Success Story
              </span>
            </h1>
            
            <p className="text-lg md:text-xl bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent max-w-4xl mx-auto mb-8 leading-relaxed font-medium">
              Transform your business with intelligent automation solutions that work around the clock to grow your revenue and delight your customers.
            </p>
            
            {/* Animated Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <AnimatedCounter 
                value={99} 
                suffix="%" 
                label="Uptime Guarantee" 
                delay={500} 
                color="from-pink-600 to-purple-600"
              />
              <AnimatedCounter 
                value={2} 
                suffix="s" 
                label="Average Response Time" 
                delay={700} 
                color="from-purple-600 to-cyan-600"
              />
              <AnimatedCounter 
                value={24} 
                suffix="/7" 
                label="Always Available" 
                delay={900} 
                color="from-cyan-600 to-pink-600"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-8 md:py-12 px-6 md:px-12 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center px-4 py-1 bg-slate-100 text-slate-700 font-bold text-xs tracking-widest rounded-full mb-3">
              <Target className="w-4 h-4 mr-2" />
              CORE SERVICES
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
              <span className="bg-gradient-to-r from-pink-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent">
                Three Powerful
              </span>
              <span className="block bg-gradient-to-r from-cyan-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Automation Solutions
              </span>
            </h2>
            <p className="text-base bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent max-w-3xl mx-auto leading-relaxed font-medium">
              Designed to streamline your operations and accelerate growth with cutting-edge AI technology.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
                benefits={service.benefits}
                delay={index * 200}
                accentColor={service.accentColor}
              />
            ))}
          </div>

          {/* Process Section */}
          <div className="relative">
            {/* Neon Border */}
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 rounded-3xl p-[2px]">
              <div className="bg-white rounded-3xl w-full h-full"></div>
            </div>
            
            <div className="relative z-10 p-6 md:p-8">
              <div className="text-center mb-8">
                <div className="inline-flex items-center px-4 py-1 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold text-xs tracking-widest rounded-full mb-3">
                  <Clock className="w-4 h-4 mr-2" />
                  OUR PROCESS
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
                  How We Transform
                  <span className="block bg-gradient-to-r from-purple-600 to-cyan-600 bg-clip-text text-transparent">
                    Your Business
                  </span>
                </h3>
                <p className="text-base text-slate-600 max-w-2xl mx-auto">
                  Our proven 4-step process to revolutionize your operations
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                  { step: "01", title: "Analyze", desc: "Deep dive into your current workflows and identify optimization opportunities", color: "from-pink-500 to-purple-600" },
                  { step: "02", title: "Design", desc: "Create custom AI solutions tailored to your specific business needs", color: "from-purple-500 to-cyan-500" },
                  { step: "03", title: "Implement", desc: "Deploy and integrate seamlessly with your existing systems", color: "from-cyan-500 to-pink-500" },
                  { step: "04", title: "Optimize", desc: "Continuously monitor, improve, and scale your automation", color: "from-pink-600 to-purple-600" }
                ].map((item, index) => (
                  <div key={index} className="text-center group">
                    <div className={`w-12 h-12 bg-gradient-to-r ${item.color} text-white font-bold text-lg rounded-xl flex items-center justify-center mx-auto mb-3 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 shadow-lg`}>
                      {item.step}
                    </div>
                    <h4 className="text-lg font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">{item.title}</h4>
                    <p className="bg-gradient-to-r from-slate-600 to-purple-600 bg-clip-text text-transparent leading-relaxed font-medium text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-8 md:py-12 px-6 md:px-12 lg:px-20 bg-slate-900 relative overflow-hidden">
        {/* Neon Grid Background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              linear-gradient(rgba(255, 0, 128, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 255, 255, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}></div>
        </div>

        {/* Floating Neon Elements */}
        <div className="absolute top-20 left-10 w-3 h-3 bg-pink-500 rounded-full animate-pulse opacity-60"></div>
        <div className="absolute top-40 right-20 w-2 h-2 bg-cyan-400 rounded-full animate-ping opacity-40"></div>
        <div className="absolute bottom-32 left-1/4 w-4 h-4 bg-purple-500 rounded-full animate-bounce opacity-50"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-1 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold text-xs tracking-widest rounded-full mb-4">
              <Mail className="w-4 h-4 mr-2" />
              GET IN TOUCH
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
              <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Ready to
              </span>
              <span className="block bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Get Started?
              </span>
            </h2>
            
            <p className="text-base bg-gradient-to-r from-purple-300 to-cyan-300 bg-clip-text text-transparent max-w-2xl mx-auto font-medium mb-8 px-4">
              Get in touch for a free consultation and custom proposal.
            </p>
            
            {/* Contact Information */}
            <div className="max-w-xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-purple-500/30 shadow-2xl">
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row items-center justify-center group">
                    <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl flex items-center justify-center mb-2 sm:mb-0 sm:mr-4 group-hover:scale-110 transition-transform duration-300">
                      <Mail className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-center sm:text-left">
                      <div className="text-xs text-purple-300 font-semibold mb-1">EMAIL</div>
                      <a href="mailto:vincent@vinlandfinancial.com" className="text-white text-sm sm:text-base font-bold hover:text-pink-300 transition-colors duration-300 break-all">
                        vincent@vinlandfinancial.com
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row items-center justify-center group">
                    <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-xl flex items-center justify-center mb-2 sm:mb-0 sm:mr-4 group-hover:scale-110 transition-transform duration-300">
                      <Phone className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-center sm:text-left">
                      <div className="text-xs text-cyan-300 font-semibold mb-1">PHONE</div>
                      <a href="tel:630-470-0835" className="text-white text-sm sm:text-base font-bold hover:text-cyan-300 transition-colors duration-300">
                        630-470-0835
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row items-center justify-center group">
                    <div className="w-10 h-10 bg-gradient-to-r from-cyan-500 to-pink-500 rounded-xl flex items-center justify-center mb-2 sm:mb-0 sm:mr-4 group-hover:scale-110 transition-transform duration-300">
                      <MapPin className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-center sm:text-left">
                      <div className="text-xs text-pink-300 font-semibold mb-1">AVAILABILITY</div>
                      <span className="text-white text-sm sm:text-base font-bold">
                        Remote & On-site Available
                      </span>
                    </div>
                  </div>
                </div>
                
                {/* Call to Action */}
                <div className="mt-6 pt-4 border-t border-purple-500/30">
                  <a href="/consultation" className="inline-block bg-gradient-to-r from-pink-500 via-purple-600 to-cyan-500 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/30 transform hover:-translate-y-1 text-sm tracking-wide">
                    Get Your Free Consultation
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};