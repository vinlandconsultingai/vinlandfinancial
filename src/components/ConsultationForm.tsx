import React, { useState } from 'react';
import { ArrowLeft, Send, CheckCircle, AlertCircle, User, Mail, Building, Target, MessageSquare, FileText } from 'lucide-react';
import { supabase, type ConsultationRequest } from '../lib/supabase';
import { Header } from './Header';

interface FormData {
  name: string;
  email: string;
  selectedService: string;
  companyName: string;
  problemToSolve: string;
  additionalInfo: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  selectedService?: string;
  companyName?: string;
  problemToSolve?: string;
}

export const ConsultationForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    selectedService: '',
    companyName: '',
    problemToSolve: '',
    additionalInfo: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const serviceOptions = [
    { value: '', label: 'Select a service...' },
    { value: 'ai-agent', label: 'AI Agent - 24/7 Customer Support' },
    { value: 'lead-generation', label: 'Lead Generation - Automated Prospecting' },
    { value: 'crm-sync', label: 'CRM Sync - Data Integration & Automation' }
  ];

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.selectedService) {
      newErrors.selectedService = 'Please select a service';
    }

    if (!formData.companyName.trim()) {
      newErrors.companyName = 'Company name is required';
    }

    if (!formData.problemToSolve.trim()) {
      newErrors.problemToSolve = 'Please describe what you\'re looking to solve';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      console.log('Submitting consultation request...', {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        selected_service: formData.selectedService,
        company_name: formData.companyName.trim(),
        problem_to_solve: formData.problemToSolve.trim()
      });

      // Prepare data for Supabase
      const consultationData: Omit<ConsultationRequest, 'id' | 'created_at' | 'updated_at'> = {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        selected_service: formData.selectedService,
        company_name: formData.companyName.trim(),
        problem_to_solve: formData.problemToSolve.trim(),
        additional_info: formData.additionalInfo.trim() || ''
      };

      console.log('Prepared data for Supabase:', consultationData);

      // Insert into Supabase
      const { data, error } = await supabase
        .from('consultation_requests')
        .insert([consultationData])
        .select();

      if (error) {
        console.error('Supabase error details:', error);
        throw error;
      }

      console.log('Consultation request submitted successfully:', data);
      setIsSubmitted(true);
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        selectedService: '',
        companyName: '',
        problemToSolve: '',
        additionalInfo: ''
      });
      
    } catch (error) {
      console.error('Error submitting consultation request:', error);
      
      // More detailed error handling
      let errorMessage = 'Failed to submit request. Please try again.';
      
      if (error instanceof Error) {
        if (error.message.includes('row-level security')) {
          errorMessage = 'Database security error. Please contact support.';
        } else if (error.message.includes('network')) {
          errorMessage = 'Network error. Please check your connection and try again.';
        } else {
          errorMessage = `Submission failed: ${error.message}`;
        }
      }
      
      setSubmitError(
        errorMessage
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBackToHome = () => {
    window.history.back();
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <Header />
        <div className="flex items-center justify-center px-6 pt-24">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-white rounded-3xl p-12 shadow-2xl border border-purple-500/20">
            <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircle className="w-10 h-10 text-white" />
            </div>
            
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
              Thank You!
            </h1>
            
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              We've received your consultation request. Our AI automation experts will review your information and get back to you within 24 hours with a customized solution proposal.
            </p>
            
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 mb-8">
              <p className="text-slate-700 font-medium">
                <strong>Next Steps:</strong> Check your email for a confirmation and expect a call from our team to discuss your specific automation needs.
              </p>
            </div>
            
            <button
              onClick={handleBackToHome}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/25 transform hover:-translate-y-1"
            >
              Return to Homepage
            </button>
          </div>
        </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative">
      <Header />
      
      {/* Background Effects */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-purple-400 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      <div className="relative z-10 py-12 px-6 pt-24">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6 leading-tight px-2">
              <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Get Your Free
              </span>
              <span className="block bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent break-words">
                AI Consultation
              </span>
            </h1>
            
            <p className="text-base sm:text-lg md:text-xl text-purple-200 max-w-3xl mx-auto leading-relaxed px-4">
              Tell us about your business challenges and we'll create a custom AI automation solution to transform your operations.
            </p>
          </div>

          {/* Form */}
          <div className="relative">
            {/* Neon Border */}
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 rounded-3xl p-[2px]">
              <div className="bg-white rounded-3xl w-full h-full"></div>
            </div>
            
            <div className="relative z-10 p-4 sm:p-6 md:p-8 lg:p-12">
              <form onSubmit={handleSubmit} className="space-y-6 md:space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
                  {/* Name Field */}
                  <div>
                    <label htmlFor="name" className="flex items-center text-xs sm:text-sm font-bold text-slate-700 mb-2 md:mb-3 tracking-wide">
                      <User className="w-4 h-4 mr-2 text-purple-600" />
                      FULL NAME *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your full name"
                      className={`w-full px-4 sm:px-6 py-3 sm:py-4 border-2 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-base sm:text-lg font-medium ${
                        errors.name ? 'border-red-500' : 'border-slate-200'
                      }`}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                    />
                    {errors.name && (
                      <p id="name-error" className="mt-2 text-red-600 text-sm flex items-center">
                        <AlertCircle className="w-4 h-4 mr-1" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email Field */}
                  <div>
                    <label htmlFor="email" className="flex items-center text-xs sm:text-sm font-bold text-slate-700 mb-2 md:mb-3 tracking-wide">
                      <Mail className="w-4 h-4 mr-2 text-purple-600" />
                      EMAIL ADDRESS *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="your.email@company.com"
                      className={`w-full px-4 sm:px-6 py-3 sm:py-4 border-2 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-base sm:text-lg font-medium ${
                        errors.email ? 'border-red-500' : 'border-slate-200'
                      }`}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                    />
                    {errors.email && (
                      <p id="email-error" className="mt-2 text-red-600 text-sm flex items-center">
                        <AlertCircle className="w-4 h-4 mr-1" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
                  {/* Service Selection */}
                  <div>
                    <label htmlFor="selectedService" className="flex items-center text-xs sm:text-sm font-bold text-slate-700 mb-2 md:mb-3 tracking-wide">
                      <Target className="w-4 h-4 mr-2 text-purple-600" />
                      SELECTED SERVICE *
                    </label>
                    <select
                      id="selectedService"
                      name="selectedService"
                      value={formData.selectedService}
                      onChange={handleInputChange}
                      className={`w-full px-4 sm:px-6 py-3 sm:py-4 border-2 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-base sm:text-lg font-medium bg-white ${
                        errors.selectedService ? 'border-red-500' : 'border-slate-200'
                      }`}
                      aria-describedby={errors.selectedService ? 'service-error' : undefined}
                    >
                      {serviceOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    {errors.selectedService && (
                      <p id="service-error" className="mt-2 text-red-600 text-sm flex items-center">
                        <AlertCircle className="w-4 h-4 mr-1" />
                        {errors.selectedService}
                      </p>
                    )}
                  </div>

                  {/* Company Name */}
                  <div>
                    <label htmlFor="companyName" className="flex items-center text-xs sm:text-sm font-bold text-slate-700 mb-2 md:mb-3 tracking-wide">
                      <Building className="w-4 h-4 mr-2 text-purple-600" />
                      COMPANY NAME *
                    </label>
                    <input
                      type="text"
                      id="companyName"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleInputChange}
                      placeholder="Your company name"
                      className={`w-full px-4 sm:px-6 py-3 sm:py-4 border-2 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-base sm:text-lg font-medium ${
                        errors.companyName ? 'border-red-500' : 'border-slate-200'
                      }`}
                      aria-describedby={errors.companyName ? 'company-error' : undefined}
                    />
                    {errors.companyName && (
                      <p id="company-error" className="mt-2 text-red-600 text-sm flex items-center">
                        <AlertCircle className="w-4 h-4 mr-1" />
                        {errors.companyName}
                      </p>
                    )}
                  </div>
                </div>

                {/* Problem to Solve */}
                <div>
                  <label htmlFor="problemToSolve" className="flex items-center text-xs sm:text-sm font-bold text-slate-700 mb-2 md:mb-3 tracking-wide">
                    <MessageSquare className="w-4 h-4 mr-2 text-purple-600" />
                    WHAT ARE YOU LOOKING TO SOLVE? *
                  </label>
                  <textarea
                    id="problemToSolve"
                    name="problemToSolve"
                    value={formData.problemToSolve}
                    onChange={handleInputChange}
                    rows={3}
                    placeholder="Describe your current challenges, pain points, or goals you want to achieve with AI automation..."
                    className={`w-full px-4 sm:px-6 py-3 sm:py-4 border-2 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 resize-none text-base sm:text-lg font-medium ${
                      errors.problemToSolve ? 'border-red-500' : 'border-slate-200'
                    }`}
                    aria-describedby={errors.problemToSolve ? 'problem-error' : undefined}
                  />
                  {errors.problemToSolve && (
                    <p id="problem-error" className="mt-2 text-red-600 text-sm flex items-center">
                      <AlertCircle className="w-4 h-4 mr-1" />
                      {errors.problemToSolve}
                    </p>
                  )}
                </div>

                {/* Additional Information */}
                <div>
                  <label htmlFor="additionalInfo" className="flex items-center text-xs sm:text-sm font-bold text-slate-700 mb-2 md:mb-3 tracking-wide">
                    <FileText className="w-4 h-4 mr-2 text-slate-400" />
                    ADDITIONAL INFORMATION <span className="text-slate-400 font-normal">(Optional)</span>
                  </label>
                  <textarea
                    id="additionalInfo"
                    name="additionalInfo"
                    value={formData.additionalInfo}
                    onChange={handleInputChange}
                    rows={2}
                    placeholder="Any additional details, specific requirements, or questions you'd like to share..."
                    className="w-full px-4 sm:px-6 py-3 sm:py-4 border-2 border-slate-200 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 resize-none text-base sm:text-lg font-medium"
                  />
                </div>

                {/* Submit Button */}
                <div className="text-center pt-2 md:pt-4">
                  {submitError && (
                    <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-2xl">
                      <p className="text-red-600 text-sm flex items-center justify-center">
                        <AlertCircle className="w-4 h-4 mr-2" />
                        {submitError}
                      </p>
                    </div>
                  )}
                  
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto bg-gradient-to-r from-pink-500 via-purple-600 to-cyan-500 text-white font-bold py-4 sm:py-5 px-8 sm:px-12 rounded-2xl transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/30 transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none text-lg sm:text-xl tracking-wide min-w-[200px]"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
                        SUBMITTING...
                      </div>
                    ) : (
                      <span className="flex items-center justify-center">
                        <Send className="mr-3 w-5 h-5" />
                        GET MY FREE CONSULTATION
                      </span>
                    )}
                  </button>
                  
                  <p className="text-slate-500 text-xs sm:text-sm mt-3 md:mt-4 px-2">
                    * Required fields. We'll respond within 24 hours.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};