
'use client';

import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, ArrowRight } from "lucide-react";
import { saveUserSession } from '@/lib/local-storage';
import { initializeEmailJS } from '@/lib/emailjs-service';
import { useRouter } from 'next/navigation';
import { toast } from "sonner";

export default function UserForm() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // EmailJS initialization
    initializeEmailJS();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim() || !email.trim()) {
      toast.error('Please fill in all fields');
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    setIsLoading(true);
    
    try {
      // Save user session locally
      const userId = saveUserSession({
        name: name.trim(),
        email: email.trim().toLowerCase()
      });

      console.log('✅ User session saved:', userId);
      toast.success('Data saved! Assessment starting...');
      
      // Navigate to quiz
      setTimeout(() => {
        router.push('/quiz');
      }, 1000);
      
    } catch (error) {
      console.error('Error saving user:', error);
      toast.error('Error saving data');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="name" className="text-sm font-medium text-gray-700">
          Your Name *
        </Label>
        <Input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full Name"
          required
          className="h-12 text-base border-2 border-gray-200 focus:border-purple-500 transition-colors"
          disabled={isLoading}
        />
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="email" className="text-sm font-medium text-gray-700">
          Email Address *
        </Label>
        <Input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          required
          className="h-12 text-base border-2 border-gray-200 focus:border-purple-500 transition-colors"
          disabled={isLoading}
        />
      </div>
      
      <div className="pt-4">
        <Button
          type="submit"
          disabled={isLoading || !name.trim() || !email.trim()}
          className="w-full h-12 text-base font-semibold bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Processing...
            </>
          ) : (
            <>
              Start Assessment
              <ArrowRight className="w-5 h-5 ml-2" />
            </>
          )}
        </Button>
      </div>
      
      <div className="text-center pt-4">
        <p className="text-xs text-gray-500 leading-relaxed">
          Your data will be treated confidentially and used only for assessment purposes.
          You will receive detailed results via email after completing the assessment.
        </p>
      </div>
    </form>
  );
}
