'use client'

import React, { useEffect, useState } from 'react';
import { Check } from 'lucide-react';

interface SuccessPageProps {
  navigate: (path: string) => void;
}

export const SuccessPage: React.FC<SuccessPageProps> = ({ navigate }) => {
  const [orderId, setOrderId] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setOrderId(params.get('order_id'));
    
    // Clear the draft survey data now that the order is successful
    // This ensures if they go back to "Create", they start fresh.
    localStorage.removeItem('beloved_survey_temp');
  }, []);

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center">
       <div className="max-w-2xl w-full animate-fade-in-up">
          <div className="w-20 h-20 bg-success rounded-full flex items-center justify-center text-white mx-auto mb-8 shadow-lg">
             <Check size={40} strokeWidth={4} />
          </div>
          
          <h1 className="font-serif text-3xl md:text-5xl font-bold text-dark mb-6">
            Thank You! Your Order is Confirmed 🎵
          </h1>
          
          <p className="text-medium text-lg leading-relaxed max-w-lg mx-auto mb-6">
             We're excited to create your personalized song! You'll receive a confirmation email shortly with your order details.
          </p>
          
          <div className="flex flex-col gap-3 mb-10">
             {orderId && (
                <div className="text-dark font-medium bg-secondary/50 py-2 px-4 rounded-lg self-center border border-border/50">
                  Order ID: <span className="font-mono text-primary">{orderId}</span>
                </div>
             )}
             <div className="inline-block bg-secondary px-6 py-3 rounded-full text-primary font-bold border border-border self-center">
                Expected delivery: {new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
             </div>
          </div>
          
          <div className="border-t border-border pt-12">
             <h2 className="font-serif text-2xl text-dark mb-8">What happens next?</h2>
             <div className="space-y-4 max-w-md mx-auto text-left">
                {[
                  "📧 Check your email for order confirmation",
                  "🎵 Our team begins crafting your custom song",
                  "💌 Receive your song link via email in 5 days"
                ].map((step, i) => (
                   <div key={i} className="flex items-center gap-4 bg-secondary p-4 rounded-lg">
                      <div className="w-2 h-2 rounded-full bg-primary shrink-0"></div>
                      <span className="text-medium font-medium">{step}</span>
                   </div>
                ))}
             </div>
          </div>
          
          <button 
             onClick={() => navigate('home')}
             className="mt-12 bg-primary hover:bg-primary-dark text-white px-10 py-4 rounded-lg font-semibold shadow-md transition-all"
          >
             Return to Homepage
          </button>
       </div>
    </div>
  );
};