'use client'

import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Gift, CheckCircle } from 'lucide-react';
import { SurveyData, CheckoutStep } from '../types';

interface CreateSurveyProps {
  navigate: (path: string) => void;
}

const INITIAL_DATA: SurveyData = {
  recipientType: '',
  recipientName: '',
  genre: '',
  qualities: '',
  memories: '',
  specialMessage: '',
  email: ''
};

export const CreateSurvey: React.FC<CreateSurveyProps> = ({ navigate }) => {
  const [step, setStep] = useState<CheckoutStep>(CheckoutStep.BASICS);
  const [data, setData] = useState<SurveyData>(INITIAL_DATA);
  const [loading, setLoading] = useState(false);
  const [emailError, setEmailError] = useState<string>('');
  const [globalError, setGlobalError] = useState<string>('');

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('beloved_survey_temp');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setData({ ...INITIAL_DATA, ...parsed });
      } catch (e) {
        console.error("Failed to parse saved survey", e);
      }
    }

    // Check for cancellation
    const params = new URLSearchParams(window.location.search);
    if (params.get('canceled') === 'true') {
      setGlobalError("Payment was canceled. You can try again below.");
      // Go to review step immediately if data exists
      setStep(CheckoutStep.REVIEW);
      
      // Clean URL
      const newUrl = window.location.pathname;
      window.history.replaceState({}, '', newUrl);
    }
  }, []);

  // Save to local storage on change
  useEffect(() => {
    localStorage.setItem('beloved_survey_temp', JSON.stringify(data));
  }, [data]);

  const updateData = (field: keyof SurveyData, value: string) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (!validateStep()) return;
    setStep(prev => prev + 1);
    window.scrollTo(0, 0);
  };

  const handleBack = () => {
    if (step === 1) {
      navigate('home');
    } else {
      setStep(prev => prev - 1);
      window.scrollTo(0, 0);
    }
  };

  const validateStep = () => {
    switch (step) {
      case CheckoutStep.BASICS:
        return !!(data.recipientType && data.recipientName.trim());
      case CheckoutStep.GENRE:
        return !!data.genre;
      case CheckoutStep.QUALITIES:
        return !!data.qualities.trim();
      case CheckoutStep.MEMORIES:
        return !!data.memories.trim();
      case CheckoutStep.MESSAGE:
        return true; 
      default:
        return true;
    }
  };

  const handleCheckout = async () => {
    setGlobalError('');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailRegex.test(data.email)) {
      setEmailError("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    
    try {
      // We send the current 'data' state. This ensures any recent edits are included.
      const response = await fetch('/api/create-checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: data.email,
          surveyData: data,
        }),
      });

      // Read response safely as text first (some errors may not include a JSON body)
      const raw = await response.text();

      if (!response.ok) {
        let errorMessage = 'Failed to initiate checkout';
        try {
          const parsedError = raw ? JSON.parse(raw) : null;
          errorMessage = parsedError?.error || parsedError?.message || errorMessage;
        } catch (e) {
          errorMessage = response.statusText || errorMessage;
        }
        throw new Error(errorMessage);
      }

      let parsed;
      try {
        parsed = raw ? JSON.parse(raw) : {};
      } catch (e) {
        throw new Error('Invalid server response');
      }

      const { checkoutUrl } = parsed;

      if (!checkoutUrl) {
        throw new Error('No checkout URL returned from server');
      }

      // Redirect to Polar
      window.location.href = checkoutUrl;
      
    } catch (error: any) {
      console.error('Checkout error:', error);
      setGlobalError(error.message || "Something went wrong initiating checkout. Please try again.");
      setLoading(false);
    }
  };

  const progressPercentage = Math.min((step / 5) * 100, 100);

  // Helper for date formatting (e.g., "Jan 6")
  const getDeliveryDate = () => {
    // UPDATED to 5 days
    const date = new Date(Date.now() + 5 * 24 * 60 * 60 * 1000);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="min-h-screen bg-secondary flex flex-col items-center py-8 px-4">
      {/* Progress Header */}
      <div className="w-full max-w-4xl mb-8">
        <div className="flex justify-between text-sm text-medium mb-2 font-medium">
          <span>Step {step > 5 ? 5 : step} of 5</span>
          <span>{step === 6 ? 100 : Math.round(progressPercentage)}% Complete</span>
        </div>
        <div className="w-full h-1 bg-border rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary transition-all duration-500 ease-out"
            style={{ width: `${step === 6 ? 100 : progressPercentage}%` }}
          />
        </div>
      </div>

      <div className="w-full max-w-3xl">
        {/* Step 1: Basics */}
        {step === CheckoutStep.BASICS && (
          <div className="animate-fade-in space-y-8">
            <div className="text-center space-y-2">
              <h1 className="font-serif text-3xl md:text-4xl font-bold text-dark">Let's start with the basics</h1>
              <p className="text-accent text-lg">Tell us about the special person in your life</p>
            </div>
            
            <div className="bg-white p-6 md:p-10 rounded-2xl shadow-sm border border-border space-y-8">
              <div className="space-y-4">
                <label className="block text-dark font-semibold">Who's this for? <span className="text-red-500">*</span></label>
                <div className="flex flex-wrap gap-3">
                  {['Husband', 'Wife', 'Children', 'Father', 'Mother', 'Sibling', 'Friend', 'Myself', 'Other'].map(opt => (
                    <button
                      key={opt}
                      onClick={() => updateData('recipientType', opt)}
                      className={`px-6 py-3 rounded-full border-2 text-[15px] font-medium transition-all ${
                        data.recipientType === opt 
                          ? 'bg-primary border-primary text-white shadow-md' 
                          : 'bg-white border-border text-dark hover:border-primary'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <label className="block text-dark font-semibold">What's their name? <span className="text-red-500">*</span></label>
                <input 
                  type="text"
                  value={data.recipientName}
                  onChange={(e) => updateData('recipientName', e.target.value)}
                  placeholder="Enter their first name"
                  className="w-full border-2 border-border rounded-lg p-4 font-sans text-dark focus:border-primary focus:outline-none transition-colors"
                />
                <p className="text-sm text-accent italic">Tip: add pronunciation for clarity (e.g. Joaquin: wah-keen)</p>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Genre */}
        {step === CheckoutStep.GENRE && (
          <div className="animate-fade-in space-y-8 text-center">
             <div className="space-y-2">
              <h1 className="font-serif text-3xl md:text-4xl font-bold text-dark">Choose a Genre</h1>
            </div>

            <div className="bg-white p-6 md:p-10 rounded-2xl shadow-sm border border-border">
               <label className="block text-dark font-semibold text-left mb-6">Preferred Genre <span className="text-red-500">*</span></label>
               <div className="flex flex-wrap gap-4 justify-center">
                  {['Pop', 'Country', 'Rock', 'R&B', 'Jazz', 'Worship', 'Rap / Hip-Hop'].map(opt => (
                    <button
                      key={opt}
                      onClick={() => updateData('genre', opt)}
                      className={`px-8 py-4 rounded-full border-2 text-base font-medium transition-all min-w-[120px] ${
                        data.genre === opt 
                          ? 'bg-primary border-primary text-white shadow-md scale-105' 
                          : 'bg-white border-border text-dark hover:border-primary'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
               </div>
            </div>
          </div>
        )}

        {/* Step 3: Qualities */}
        {step === CheckoutStep.QUALITIES && (
           <div className="animate-fade-in space-y-8">
            <div className="text-center space-y-2">
              <h1 className="font-serif text-3xl md:text-4xl font-bold text-dark">What makes them special?</h1>
              <p className="text-accent text-lg">Describe their character and the qualities you love most</p>
            </div>
            
            <div className="bg-white p-6 md:p-10 rounded-2xl shadow-sm border border-border relative">
               <label className="block text-dark font-semibold mb-4">Their beautiful qualities <span className="text-red-500">*</span></label>
               <textarea 
                  value={data.qualities}
                  onChange={(e) => updateData('qualities', e.target.value)}
                  maxLength={500}
                  className="w-full h-40 border-2 border-border rounded-lg p-4 font-sans text-dark focus:border-primary focus:outline-none resize-none leading-relaxed"
                  placeholder="Are they a joyful spirit, wise, funny, encouraging? What makes them the incredible person they are?"
               />
               <div className="text-right text-xs text-accent mt-2">{data.qualities.length}/500</div>
            </div>
          </div>
        )}

        {/* Step 4: Memories */}
        {step === CheckoutStep.MEMORIES && (
           <div className="animate-fade-in space-y-8">
            <div className="text-center space-y-2">
              <h1 className="font-serif text-3xl md:text-4xl font-bold text-dark">Share your favorite memories</h1>
              <p className="text-accent text-lg">What moments with them do you treasure most?</p>
            </div>
            
            <div className="bg-white p-6 md:p-10 rounded-2xl shadow-sm border border-border relative">
               <label className="block text-dark font-semibold mb-4">Special moments together <span className="text-red-500">*</span></label>
               <textarea 
                  value={data.memories}
                  onChange={(e) => updateData('memories', e.target.value)}
                  maxLength={500}
                  className="w-full h-40 border-2 border-border rounded-lg p-4 font-sans text-dark focus:border-primary focus:outline-none resize-none leading-relaxed"
                  placeholder="Tell us about the moments that defined your journey. How you met, inside jokes, special years, or moments that made your relationship unique. Whether it’s a prayer you shared, a funny story from years ago, or a major life milestone, these details help us tell your story through song."
               />
               <div className="text-right text-xs text-accent mt-2">{data.memories.length}/500</div>
            </div>
          </div>
        )}

        {/* Step 5: Message */}
        {step === CheckoutStep.MESSAGE && (
           <div className="animate-fade-in space-y-8">
            <div className="text-center space-y-2">
              <h1 className="font-serif text-3xl md:text-4xl font-bold text-dark">A message from your heart</h1>
              <p className="text-accent text-lg">Write anything else that you feel would be relevant to include in your song.</p>
            </div>
            
            <div className="bg-white p-6 md:p-10 rounded-2xl shadow-sm border border-border relative">
               <label className="block text-dark font-semibold mb-4">Special message</label>
               <textarea 
                  value={data.specialMessage}
                  onChange={(e) => updateData('specialMessage', e.target.value)}
                  maxLength={500}
                  className="w-full h-40 border-2 border-border rounded-lg p-4 font-sans text-dark focus:border-primary focus:outline-none resize-none leading-relaxed"
                  placeholder="What do you want them to know, feel, or remember?"
               />
               <div className="text-right text-xs text-accent mt-2">{data.specialMessage.length}/500</div>
            </div>
          </div>
        )}

        {/* Step 6: Checkout */}
        {step === CheckoutStep.REVIEW && (
          <div className="animate-fade-in">
             <div className="text-center mb-8">
              <h1 className="font-serif text-3xl font-bold text-dark mb-2">Almost There! Complete Your Order</h1>
              
              {/* Personalized sub-header */}
              <p className="text-medium text-lg leading-relaxed max-w-2xl mx-auto mb-6">
                You're just one click away from creating a beautiful, personalized song for <span className="text-primary font-bold">{data.recipientName || 'your loved one'}</span>.
              </p>

              <div className="inline-block bg-primary text-white px-5 py-2 rounded-full text-sm font-semibold shadow-sm">
                Expected song delivery: {getDeliveryDate()}
              </div>
            </div>

            {globalError && (
              <div className="max-w-3xl mx-auto mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-center font-medium animate-pulse">
                {globalError}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Summary Card - Order 2 on Mobile */}
              <div className="bg-white border-2 border-border rounded-xl p-8 shadow-sm h-fit order-2 md:order-1">
                <h3 className="font-semibold text-xl mb-6 flex items-center gap-2 text-dark">
                  <span className="text-2xl">🎵</span> Your Custom Song Order
                </h3>
                <div className="space-y-4 mb-6">
                   <div className="flex justify-between border-b border-border pb-2">
                     <span className="text-medium">Song for:</span>
                     <span className="font-medium text-primary">{data.recipientName}</span>
                   </div>
                   <div className="flex justify-between border-b border-border pb-2">
                     <span className="text-medium">Genre:</span>
                     <span className="font-medium text-dark">{data.genre}</span>
                   </div>
                   <div className="flex justify-between items-end pt-2">
                     <span className="text-medium">Custom Song</span>
                     <div className="text-right">
                       <span className="text-medium line-through text-sm mr-2">$199</span>
                       <span className="text-2xl font-bold text-primary">$99 USD</span>
                       <div className="text-[10px] bg-primary text-white px-2 py-0.5 rounded ml-auto w-fit mt-1">50% OFF</div>
                     </div>
                   </div>
                </div>
                <button 
                  onClick={() => setStep(CheckoutStep.BASICS)}
                  className="w-full border-2 border-border text-primary font-medium py-3 rounded-lg hover:bg-secondary transition-colors"
                >
                  ✏️ Review or Edit Survey
                </button>
              </div>

              {/* Payment Section - Order 1 on Mobile */}
              <div className="bg-white p-8 rounded-xl shadow-sm border border-border h-fit order-1 md:order-2">
                 <div className="mb-6">
                    <label className="block text-dark font-semibold mb-2">Your Email Address <span className="text-red-500">*</span></label>
                    <input 
                      type="email"
                      value={data.email}
                      onChange={(e) => {
                        updateData('email', e.target.value);
                        if (emailError) setEmailError('');
                      }}
                      placeholder="you@email.com"
                      className={`w-full border-2 rounded-lg p-3 focus:outline-none transition-colors ${emailError ? 'border-red-500 focus:border-red-500' : 'border-border focus:border-primary'}`}
                    />
                    {emailError && (
                      <p className="text-red-500 text-sm mt-2 flex items-center gap-1 animate-fade-in">
                        <span>⚠️</span> {emailError}
                      </p>
                    )}
                 </div>

                 <button 
                  onClick={handleCheckout}
                  disabled={loading}
                  className="w-full bg-primary hover:bg-primary-dark text-white text-lg font-bold py-4 rounded-lg shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                 >
                   {loading ? <span className="animate-spin">⌛</span> : <Gift size={20} />}
                   {loading ? 'Processing...' : 'Create My Song'}
                 </button>
                 
                 <div className="text-center mt-4 flex items-center justify-center gap-2 text-primary-dark text-sm font-medium">
                   <CheckCircle size={16} /> 30-Day Money Back Guarantee
                 </div>
              </div>
            </div>

            <div className="mt-8 bg-[#F9FAF8] border border-border rounded-xl p-6 flex gap-4 items-start max-w-2xl mx-auto">
               <div className="bg-white p-2 rounded-full shadow-sm">🎁</div>
               <div>
                 <h4 className="font-bold text-accent mb-1">Limited Time Offer</h4>
                 <p className="text-sm text-accent leading-relaxed">
                   Our songs typically cost $199, but for a limited time, you can get the same professional quality for just $99 USD.
                 </p>
               </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons (Not shown on checkout) */}
        {step !== CheckoutStep.REVIEW && (
          <div className="flex justify-between mt-12 px-2">
            <button 
              onClick={handleBack}
              className="flex items-center gap-2 px-8 py-3 rounded-lg border-2 border-border text-primary font-medium hover:bg-white hover:border-primary transition-colors"
            >
              <ArrowLeft size={18} /> Back
            </button>
            
            <button 
              onClick={handleNext}
              disabled={!validateStep()}
              className="flex items-center gap-2 px-10 py-3 rounded-lg bg-primary text-white font-semibold hover:bg-primary-dark shadow-md hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next <ArrowRight size={18} />
            </button>
          </div>
        )}
        
        <div className="text-center mt-12 pb-8">
           <p className="text-xs text-medium">
             By continuing, you agree to our <span className="underline cursor-pointer">Terms of Service</span> and <span className="underline cursor-pointer">Privacy Policy</span>.
           </p>
        </div>
      </div>
    </div>
  );
};