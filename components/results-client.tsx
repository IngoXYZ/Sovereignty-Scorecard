
'use client';

import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  Trophy, 
  Target, 
  TrendingUp, 
  Mail,
  RotateCcw,
  CheckCircle
} from "lucide-react";
import { categories, getResultDetails } from '@/lib/questions';
import { getUserSession, getQuizSession, clearSession } from '@/lib/local-storage';
import { useRouter } from 'next/navigation';

interface ResultData {
  totalScore: number;
  maxScore: number;
  sovereigntyLevel: string;
  categoryScores: Record<string, number>;
  recommendations: string[];
}

export default function ResultsClient() {
  const router = useRouter();
  const [result, setResult] = useState<ResultData | null>(null);
  const [userSession, setUserSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadResults = () => {
      const user = getUserSession();
      const quiz = getQuizSession();

      if (!user || !quiz) {
        router.push('/');
        return;
      }

      setUserSession(user);
      setResult({
        totalScore: quiz.totalScore,
        maxScore: quiz.answers ? Object.keys(quiz.answers).length * 5 : 120,
        sovereigntyLevel: quiz.sovereigntyLevel,
        categoryScores: quiz.categoryScores,
        recommendations: quiz.recommendations
      });
      setLoading(false);
    };

    loadResults();
  }, [router]);

  const handleNewTest = () => {
    clearSession();
    router.push('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading results...</p>
        </div>
      </div>
    );
  }

  if (!result || !userSession) {
    return null;
  }

  const resultDetails = getResultDetails(result.sovereigntyLevel);
  const scorePercentage = (result.totalScore / result.maxScore) * 100;

  const getScoreColor = (score: number, maxScore: number) => {
    const percentage = (score / maxScore) * 100;
    if (percentage >= 80) return "text-purple-600";
    if (percentage >= 67) return "text-blue-600";
    if (percentage >= 40) return "text-yellow-600";
    return "text-red-600";
  };

  const getBadgeColor = (level: string) => {
    switch (level) {
      case 'Sovereign Wholeness':
        return "bg-purple-100 text-purple-800 border-purple-200";
      case 'Archetypal Integration':
        return "bg-blue-100 text-blue-800 border-blue-200";
      case 'Individuation Awakening':
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default:
        return "bg-red-100 text-red-800 border-red-200";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 py-8">
      <div className="max-w-4xl mx-auto px-4 space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="flex items-center justify-center mb-6">
            <CheckCircle className="w-16 h-16 text-purple-600 mr-4" />
            <div>
              <h1 className="text-4xl font-bold text-gray-900">Assessment Complete!</h1>
              <p className="text-lg text-gray-600 mt-2">
                Hello {userSession.name}, here are your sovereignty results
              </p>
            </div>
          </div>
        </div>

        {/* Overall Result */}
        <Card className="bg-white/80 backdrop-blur-sm shadow-xl border-0">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-gray-900 flex items-center justify-center gap-3">
              <Trophy className="w-8 h-8 text-yellow-500" />
              Your Sovereignty Score
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center">
              <div className={`text-6xl font-bold mb-4 ${getScoreColor(result.totalScore, result.maxScore)}`}>
                {result.totalScore}
                <span className="text-2xl text-gray-500">/{result.maxScore}</span>
              </div>
              <Badge className={`text-lg px-4 py-2 ${getBadgeColor(result.sovereigntyLevel)}`}>
                {result.sovereigntyLevel}
              </Badge>
              <p className={`text-lg font-semibold mt-4 ${resultDetails?.color ?? 'text-gray-600'}`}>
                {resultDetails?.title}
              </p>
              <p className="text-gray-700 mt-2 max-w-2xl mx-auto">
                {resultDetails?.description}
              </p>
            </div>

            <Progress 
              value={scorePercentage} 
              className="h-3"
            />
          </CardContent>
        </Card>

        {/* Quick Summary - Score Ranges */}
        <Card className="bg-white/80 backdrop-blur-sm shadow-xl border-0">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900">
              Quick Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-4">
              <p className="text-base text-gray-700 mb-4">
                <strong>Your Score:</strong> {result.totalScore}/120 ({Math.round(scorePercentage)}%)
              </p>
              <p className="text-base text-gray-700">
                <strong>Sovereignty Level:</strong> {result.sovereigntyLevel}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Category Results */}
        <Card className="bg-white/80 backdrop-blur-sm shadow-xl border-0">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900 flex items-center gap-3">
              <Target className="w-6 h-6 text-purple-600" />
              Dimension Breakdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              {Object.entries(categories).map(([key, category]) => {
                const score = result.categoryScores[key] || 0;
                const percentage = (score / 5) * 100;
                
                return (
                  <div key={key} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <h3 className="font-medium text-gray-900">{category}</h3>
                      <span className={`font-bold ${getScoreColor(score, 5)}`}>
                        {score.toFixed(1)}/5
                      </span>
                    </div>
                    <Progress value={percentage} className="h-2" />
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Recommendations */}
        <Card className="bg-white/80 backdrop-blur-sm shadow-xl border-0">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900 flex items-center gap-3">
              <TrendingUp className="w-6 h-6 text-green-600" />
              Your Personalized Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-6">
              <p className="text-base text-gray-800 font-semibold mb-2">
                {resultDetails?.recommendation}
              </p>
            </div>
            <ul className="space-y-3">
              {result.recommendations.map((recommendation, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-sm font-bold mt-0.5 flex-shrink-0">
                    {index + 1}
                  </div>
                  <p className="text-gray-700 leading-relaxed">{recommendation}</p>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Email Info */}
        <Card className="bg-purple-50 border-purple-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3 text-purple-800">
              <Mail className="w-6 h-6" />
              <div>
                <h3 className="font-semibold">Detailed Results Will Be Emailed!</h3>
                <p className="text-sm text-purple-700 mt-1">
                  A comprehensive breakdown of your sovereignty assessment, including all dimension scores, 
                  interpretation, and detailed recommendations, will be sent to your email shortly.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="text-center space-y-4">
          <Button
            onClick={handleNewTest}
            variant="outline"
            className="flex items-center gap-2 mx-auto"
          >
            <RotateCcw className="w-4 h-4" />
            Take Assessment Again
          </Button>
          
          <p className="text-sm text-gray-500">
            Want to assess your sovereignty journey again?
          </p>
        </div>
      </div>
    </div>
  );
}
