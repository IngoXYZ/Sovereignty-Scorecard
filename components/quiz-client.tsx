
'use client';

import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import { questions, getResultType, getRecommendations, categoryIntros } from '@/lib/questions';
import { saveQuizSession, getUserSession } from '@/lib/local-storage';
import { sendQuizResults } from '@/lib/emailjs-service';
import { addToMailchimp, getSovereigntyTags, getSovereigntyMergeFields } from '@/lib/mailchimp-service';
import { useRouter } from 'next/navigation';
import { toast } from "sonner";

export default function QuizClient() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [optionalAnswer, setOptionalAnswer] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [userSession, setUserSession] = useState<any>(null);
  const [showOptionalQuestion, setShowOptionalQuestion] = useState(false);

  useEffect(() => {
    const session = getUserSession();
    if (!session) {
      router.push('/');
      return;
    }
    setUserSession(session);
  }, [router]);

  const handleAnswer = (questionId: string, score: number) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: score
    }));
  };

  const canProceed = () => {
    return answers[questions[currentQuestion]?.id] !== undefined;
  };

  const calculateResults = () => {
    let totalScore = 0;
    const categoryScores: Record<string, number[]> = {
      economic_liberation: [],
      existential_liberation: [],
      geographic_liberation: []
    };

    // Calculate scores
    for (const [questionId, score] of Object.entries(answers)) {
      const question = questions.find(q => q.id === questionId);
      if (!question) continue;

      totalScore += score;
      if (categoryScores[question.category]) {
        categoryScores[question.category].push(score);
      }
    }

    // Calculate averages per category
    const finalCategoryScores: Record<string, number> = {};
    Object.entries(categoryScores).forEach(([category, scores]) => {
      if (scores.length > 0) {
        finalCategoryScores[category] = scores.reduce((a, b) => a + b, 0) / scores.length;
      }
    });

    const sovereigntyLevel = getResultType(totalScore);
    const recommendations = getRecommendations(finalCategoryScores);

    return {
      totalScore,
      maxScore: questions.length * 5,
      sovereigntyLevel,
      categoryScores: finalCategoryScores,
      recommendations
    };
  };

  const handleSubmit = async () => {
    console.log('🎯 Quiz submission started!');
    
    if (!userSession) {
      console.error('❌ No user session found!');
      return;
    }

    console.log('👤 User session:', { name: userSession.name, email: userSession.email });

    setIsSubmitting(true);
    
    try {
      console.log('📊 Calculating results...');
      const results = calculateResults();
      console.log('✅ Results calculated:', results);
      
      // Save to localStorage
      console.log('💾 Saving to localStorage...');
      saveQuizSession({
        userId: userSession.userId,
        answers,
        ...results,
        optionalAnswer
      });
      console.log('✅ Saved to localStorage');

      // Send email with results
      console.log('📧 Attempting to send email...');
      
      let emailSuccess = false;
      try {
        emailSuccess = await sendQuizResults({
          name: userSession.name,
          email: userSession.email,
          totalScore: results.totalScore,
          maxScore: results.maxScore,
          sovereigntyLevel: results.sovereigntyLevel,
          categoryScores: results.categoryScores,
          recommendations: results.recommendations,
          timestamp: new Date().toLocaleDateString('en-US') + ' ' + new Date().toLocaleTimeString('en-US'),
          optionalAnswer
        });
        console.log('📧 Email send result:', emailSuccess);
      } catch (emailError) {
        console.error('❌ Error during email sending:', emailError);
        emailSuccess = false;
      }

      // Mailchimp Integration
      let mailchimpSuccess = false;
      if (emailSuccess) {
        console.log('📮 Adding to Mailchimp...');
        try {
          const tags = getSovereigntyTags(results.sovereigntyLevel, results.totalScore, results.maxScore);
          const mergeFields = getSovereigntyMergeFields({
            totalScore: results.totalScore,
            maxScore: results.maxScore,
            sovereigntyLevel: results.sovereigntyLevel,
            categoryScores: results.categoryScores,
            timestamp: new Date().toLocaleDateString('en-US')
          });

          mailchimpSuccess = await addToMailchimp({
            email: userSession.email,
            name: userSession.name,
            tags: tags,
            mergeFields: mergeFields
          });

          console.log('📮 Mailchimp result:', mailchimpSuccess);
        } catch (mailchimpError) {
          console.error('❌ Mailchimp error:', mailchimpError);
          mailchimpSuccess = false;
        }
      }

      // Success Messages
      if (emailSuccess && mailchimpSuccess) {
        toast.success('🎉 Results sent & Newsletter subscribed!');
      } else if (emailSuccess) {
        toast.success('Results successfully sent!');
      } else {
        toast.error('Email sending failed, but results saved');
      }

      console.log('🔄 Redirecting to results page...');
      router.push('/results');
    } catch (error) {
      console.error('❌ Error submitting quiz:', error);
      toast.error('Error saving answers');
    } finally {
      console.log('🏁 Quiz submission completed');
      setIsSubmitting(false);
    }
  };

  if (!userSession) {
    return <div>Loading...</div>;
  }

  // Show optional question after all main questions
  if (showOptionalQuestion) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 py-4">
        <div className="max-w-2xl mx-auto px-4">
          <Card className="bg-white/80 backdrop-blur-sm shadow-xl border-0">
            <CardHeader className="text-center pb-3">
              <CardTitle className="text-xl font-bold text-gray-900 leading-tight">
                Optional: Which archetype do you associate with your current career?
              </CardTitle>
              <CardDescription className="text-sm text-gray-600 mt-2">
                This is completely optional. Your answer helps us understand your journey better.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <Textarea
                value={optionalAnswer}
                onChange={(e) => setOptionalAnswer(e.target.value)}
                placeholder="e.g., Hero, Shadow, Anima, Warrior, Sage..."
                className="min-h-[120px]"
              />
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-900">
                  <strong>Discover your business archetype in depth at:</strong><br/>
                  <a 
                    href="https://www.thesmallreset.org/business-archetype-test/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    https://www.thesmallreset.org/business-archetype-test/
                  </a>
                </p>
              </div>

              <div className="flex justify-between pt-4">
                <Button
                  variant="outline"
                  onClick={() => setShowOptionalQuestion(false)}
                  className="flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to Quiz
                </Button>

                <Button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    'Complete Assessment'
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const question = questions[currentQuestion];
  const currentCategory = question?.category;
  const categoryIntro = categoryIntros[currentCategory as keyof typeof categoryIntros];
  
  // Check if this is the first question of a new category
  const isFirstOfCategory = currentQuestion === 0 || 
    questions[currentQuestion - 1]?.category !== currentCategory;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 py-4">
      <div className="max-w-2xl mx-auto px-4">
        {/* Category Introduction Card */}
        {isFirstOfCategory && categoryIntro && (
          <Card className="bg-white/90 backdrop-blur-sm shadow-lg border-0 mb-6">
            <CardHeader>
              <CardTitle className="text-lg font-bold text-purple-900">
                {currentCategory === 'economic_liberation' && 'Economic Liberation (Income Independence)'}
                {currentCategory === 'existential_liberation' && 'Existential Liberation (Purpose Alignment)'}
                {currentCategory === 'geographic_liberation' && 'Geographic Liberation (Location Independence)'}
              </CardTitle>
              {categoryIntro.quote && (
                <p className="text-sm italic text-gray-600 mt-2">{categoryIntro.quote}</p>
              )}
              <p className="text-sm text-gray-700 mt-2">{categoryIntro.explanation}</p>
            </CardHeader>
          </Card>
        )}

        <Card className="bg-white/80 backdrop-blur-sm shadow-xl border-0">
          <CardHeader className="text-center pb-3">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-gray-600">
                Question {currentQuestion + 1} of {questions.length}
              </span>
              <span className="text-sm font-medium text-gray-600">
                {Math.round(progress)}% completed
              </span>
            </div>
            <Progress value={progress} className="mb-4" />
            <CardTitle className="text-xl font-bold text-gray-900 leading-tight">
              {question?.text}
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            <RadioGroup
              value={answers[question?.id]?.toString() || ""}
              onValueChange={(value) => handleAnswer(question?.id, parseInt(value))}
              className="space-y-2"
            >
              {question?.options?.map?.((option, idx) => (
                <div key={idx} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                  <RadioGroupItem 
                    value={option.score.toString()} 
                    id={`${question.id}_${option.score}`}
                    className="border-2 mt-0.5"
                  />
                  <Label 
                    htmlFor={`${question.id}_${option.score}`}
                    className="flex-1 text-sm cursor-pointer leading-snug"
                  >
                    {option.text}
                  </Label>
                </div>
              )) ?? []}
            </RadioGroup>

            <div className="flex justify-between pt-4">
              {currentQuestion > 0 ? (
                <Button
                  variant="outline"
                  onClick={() => setCurrentQuestion(prev => prev - 1)}
                  className="flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </Button>
              ) : (
                <div />
              )}

              {currentQuestion < questions.length - 1 ? (
                <Button
                  onClick={() => setCurrentQuestion(prev => prev + 1)}
                  disabled={!canProceed()}
                  className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700"
                >
                  Next
                  <ArrowRight className="w-4 h-4" />
                </Button>
              ) : (
                <Button
                  onClick={() => setShowOptionalQuestion(true)}
                  disabled={!canProceed()}
                  className="flex items-center gap-2 bg-green-600 hover:bg-green-700"
                >
                  Continue
                  <ArrowRight className="w-4 h-4" />
                </Button>
              )}
            </div>

            <div className="text-center pt-2">
              <p className="text-sm text-gray-500">
                Hello {userSession.name}! Your detailed results will be automatically sent to your email.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
