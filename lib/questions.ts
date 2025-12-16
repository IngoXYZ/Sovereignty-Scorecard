
export interface Question {
  id: string;
  category: string;
  text: string;
  type: 'likert' | 'multiple';
  options: {
    text: string;
    score: number;
  }[];
}

export const categories = {
  economic_liberation: 'Economic Liberation (Income Independence)',
  existential_liberation: 'Existential Liberation (Purpose Alignment)',
  geographic_liberation: 'Geographic Liberation (Location Independence)'
};

export const categoryIntros = {
  economic_liberation: {
    quote: '"Until you make the unconscious conscious, it will direct your life and you will call it fate." - Carl Jung',
    explanation: 'This dimension assesses your financial resilience to AI disruptions.'
  },
  existential_liberation: {
    quote: '',
    explanation: 'Assesses the shift to authentic self (Jung: Individuation as life purpose).'
  },
  geographic_liberation: {
    quote: '',
    explanation: 'Assesses whether location serves as a metaphor for inner constraints (Jung: Anima/Animus integration for balance).'
  }
};

export const questions: Question[] = [
  // ECONOMIC LIBERATION (8 questions: 7 Likert + 1 Multiple)
  {
    id: 'ec1',
    category: 'economic_liberation',
    type: 'likert',
    text: 'I have diversified income streams that protect me from AI job disruption.',
    options: [
      { text: 'Strongly Disagree', score: 1 },
      { text: 'Disagree', score: 2 },
      { text: 'Neutral', score: 3 },
      { text: 'Agree', score: 4 },
      { text: 'Strongly Agree', score: 5 }
    ]
  },
  {
    id: 'ec2',
    category: 'economic_liberation',
    type: 'likert',
    text: 'My professional identity feels like a role I play rather than my true self.',
    options: [
      { text: 'Strongly Disagree', score: 1 },
      { text: 'Disagree', score: 2 },
      { text: 'Neutral', score: 3 },
      { text: 'Agree', score: 4 },
      { text: 'Strongly Agree', score: 5 }
    ]
  },
  {
    id: 'ec3',
    category: 'economic_liberation',
    type: 'likert',
    text: 'I actively seek AI entrepreneurship opportunities and view uncertainty as a growth chance.',
    options: [
      { text: 'Strongly Disagree', score: 1 },
      { text: 'Disagree', score: 2 },
      { text: 'Neutral', score: 3 },
      { text: 'Agree', score: 4 },
      { text: 'Strongly Agree', score: 5 }
    ]
  },
  {
    id: 'ec4',
    category: 'economic_liberation',
    type: 'likert',
    text: 'My finances allow me to take risks without existential fear.',
    options: [
      { text: 'Strongly Disagree', score: 1 },
      { text: 'Disagree', score: 2 },
      { text: 'Neutral', score: 3 },
      { text: 'Agree', score: 4 },
      { text: 'Strongly Agree', score: 5 }
    ]
  },
  {
    id: 'ec5',
    category: 'economic_liberation',
    type: 'likert',
    text: 'I integrate rejected career desires (e.g., suppressed creativity) into my income strategies.',
    options: [
      { text: 'Strongly Disagree', score: 1 },
      { text: 'Disagree', score: 2 },
      { text: 'Neutral', score: 3 },
      { text: 'Agree', score: 4 },
      { text: 'Strongly Agree', score: 5 }
    ]
  },
  {
    id: 'ec6',
    category: 'economic_liberation',
    type: 'likert',
    text: 'I view AI-driven changes as a wake-up call to build true financial independence.',
    options: [
      { text: 'Strongly Disagree', score: 1 },
      { text: 'Disagree', score: 2 },
      { text: 'Neutral', score: 3 },
      { text: 'Agree', score: 4 },
      { text: 'Strongly Agree', score: 5 }
    ]
  },
  {
    id: 'ec7',
    category: 'economic_liberation',
    type: 'likert',
    text: 'I love my financial fate, including setbacks (Amor Fati).',
    options: [
      { text: 'Strongly Disagree', score: 1 },
      { text: 'Disagree', score: 2 },
      { text: 'Neutral', score: 3 },
      { text: 'Agree', score: 4 },
      { text: 'Strongly Agree', score: 5 }
    ]
  },
  {
    id: 'ec8',
    category: 'economic_liberation',
    type: 'multiple',
    text: 'Which archetype dominates your career?',
    options: [
      { text: 'Warrior (proactive)', score: 5 },
      { text: 'Shadow (dependent)', score: 1 },
      { text: 'Sage (balanced)', score: 4 },
      { text: 'Fool (risk-taking)', score: 3 }
    ]
  },

  // EXISTENTIAL LIBERATION (8 questions: 7 Likert + 1 Multiple)
  {
    id: 'ex1',
    category: 'existential_liberation',
    type: 'likert',
    text: 'I regularly reflect on rejected parts of myself and integrate them.',
    options: [
      { text: 'Strongly Disagree', score: 1 },
      { text: 'Disagree', score: 2 },
      { text: 'Neutral', score: 3 },
      { text: 'Agree', score: 4 },
      { text: 'Strongly Agree', score: 5 }
    ]
  },
  {
    id: 'ex2',
    category: 'existential_liberation',
    type: 'likert',
    text: 'My daily routines feel meaningful and aligned with my deeper purpose.',
    options: [
      { text: 'Strongly Disagree', score: 1 },
      { text: 'Disagree', score: 2 },
      { text: 'Neutral', score: 3 },
      { text: 'Agree', score: 4 },
      { text: 'Strongly Agree', score: 5 }
    ]
  },
  {
    id: 'ex3',
    category: 'existential_liberation',
    type: 'likert',
    text: 'I see AI changes as a signal for my individuation (midlife crisis as opportunity).',
    options: [
      { text: 'Strongly Disagree', score: 1 },
      { text: 'Disagree', score: 2 },
      { text: 'Neutral', score: 3 },
      { text: 'Agree', score: 4 },
      { text: 'Strongly Agree', score: 5 }
    ]
  },
  {
    id: 'ex4',
    category: 'existential_liberation',
    type: 'likert',
    text: "I accept life's uncertainty as a flow rather than fighting it.",
    options: [
      { text: 'Strongly Disagree', score: 1 },
      { text: 'Disagree', score: 2 },
      { text: 'Neutral', score: 3 },
      { text: 'Agree', score: 4 },
      { text: 'Strongly Agree', score: 5 }
    ]
  },
  {
    id: 'ex5',
    category: 'existential_liberation',
    type: 'likert',
    text: 'I have a clear "Why" (life purpose) that goes beyond my job.',
    options: [
      { text: 'Strongly Disagree', score: 1 },
      { text: 'Disagree', score: 2 },
      { text: 'Neutral', score: 3 },
      { text: 'Agree', score: 4 },
      { text: 'Strongly Agree', score: 5 }
    ]
  },
  {
    id: 'ex6',
    category: 'existential_liberation',
    type: 'likert',
    text: "I use AI-related uncertainty for self-reflection rather than adopting collective anxiety.",
    options: [
      { text: 'Strongly Disagree', score: 1 },
      { text: 'Disagree', score: 2 },
      { text: 'Neutral', score: 3 },
      { text: 'Agree', score: 4 },
      { text: 'Strongly Agree', score: 5 }
    ]
  },
  {
    id: 'ex7',
    category: 'existential_liberation',
    type: 'likert',
    text: 'I revalue old values (e.g., success as job title) to self-created ones.',
    options: [
      { text: 'Strongly Disagree', score: 1 },
      { text: 'Disagree', score: 2 },
      { text: 'Neutral', score: 3 },
      { text: 'Agree', score: 4 },
      { text: 'Strongly Agree', score: 5 }
    ]
  },
  {
    id: 'ex8',
    category: 'existential_liberation',
    type: 'multiple',
    text: 'Which archetype describes your existential journey?',
    options: [
      { text: 'Hero (transforming)', score: 5 },
      { text: 'Shadow (blocked)', score: 1 },
      { text: 'Anima/Animus (balanced)', score: 4 },
      { text: 'Persona (masked)', score: 2 }
    ]
  },

  // GEOGRAPHIC LIBERATION (8 questions: 7 Likert + 1 Multiple)
  {
    id: 'ge1',
    category: 'geographic_liberation',
    type: 'likert',
    text: 'I can relocate without my career or identity suffering.',
    options: [
      { text: 'Strongly Disagree', score: 1 },
      { text: 'Disagree', score: 2 },
      { text: 'Neutral', score: 3 },
      { text: 'Agree', score: 4 },
      { text: 'Strongly Agree', score: 5 }
    ]
  },
  {
    id: 'ge2',
    category: 'geographic_liberation',
    type: 'likert',
    text: 'Fear of change (e.g., moving) stems from unexamined inner conflicts.',
    options: [
      { text: 'Strongly Disagree', score: 1 },
      { text: 'Disagree', score: 2 },
      { text: 'Neutral', score: 3 },
      { text: 'Agree', score: 4 },
      { text: 'Strongly Agree', score: 5 }
    ]
  },
  {
    id: 'ge3',
    category: 'geographic_liberation',
    type: 'likert',
    text: 'I visualize a nomadic life and plan strategically for it.',
    options: [
      { text: 'Strongly Disagree', score: 1 },
      { text: 'Disagree', score: 2 },
      { text: 'Neutral', score: 3 },
      { text: 'Agree', score: 4 },
      { text: 'Strongly Agree', score: 5 }
    ]
  },
  {
    id: 'ge4',
    category: 'geographic_liberation',
    type: 'likert',
    text: 'Geographic boundaries feel like self-imposed barriers I can overcome.',
    options: [
      { text: 'Strongly Disagree', score: 1 },
      { text: 'Disagree', score: 2 },
      { text: 'Neutral', score: 3 },
      { text: 'Agree', score: 4 },
      { text: 'Strongly Agree', score: 5 }
    ]
  },
  {
    id: 'ge5',
    category: 'geographic_liberation',
    type: 'likert',
    text: 'I let go of what ties me to places and embrace uncertainty.',
    options: [
      { text: 'Strongly Disagree', score: 1 },
      { text: 'Disagree', score: 2 },
      { text: 'Neutral', score: 3 },
      { text: 'Agree', score: 4 },
      { text: 'Strongly Agree', score: 5 }
    ]
  },
  {
    id: 'ge6',
    category: 'geographic_liberation',
    type: 'likert',
    text: 'Changing work cultures (driven by AI) inspire me to explore new locations.',
    options: [
      { text: 'Strongly Disagree', score: 1 },
      { text: 'Disagree', score: 2 },
      { text: 'Neutral', score: 3 },
      { text: 'Agree', score: 4 },
      { text: 'Strongly Agree', score: 5 }
    ]
  },
  {
    id: 'ge7',
    category: 'geographic_liberation',
    type: 'likert',
    text: 'I love my fate, including location-based challenges (Amor Fati).',
    options: [
      { text: 'Strongly Disagree', score: 1 },
      { text: 'Disagree', score: 2 },
      { text: 'Neutral', score: 3 },
      { text: 'Agree', score: 4 },
      { text: 'Strongly Agree', score: 5 }
    ]
  },
  {
    id: 'ge8',
    category: 'geographic_liberation',
    type: 'multiple',
    text: 'Which archetype represents your geographic freedom?',
    options: [
      { text: 'Explorer (mobile)', score: 5 },
      { text: 'Anchor (fixed)', score: 1 },
      { text: 'Wanderer (flowing)', score: 4 },
      { text: 'Prisoner (restricted)', score: 2 }
    ]
  }
];

export const getResultType = (totalScore: number): string => {
  // Total possible score: 24 questions * 5 points max = 120 points
  if (totalScore >= 97) return 'Sovereign Wholeness';
  if (totalScore >= 81) return 'Archetypal Integration';
  if (totalScore >= 49) return 'Individuation Awakening';
  return 'Shadow Dominance';
};

export const getResultDetails = (resultType: string) => {
  const results = {
    'Sovereign Wholeness': {
      title: 'Sovereign Wholeness ✨',
      description: 'You embody Jung\'s individuated self – free, purposeful, and AI-proof.',
      recommendation: 'Maintain with community: Share your story. Explore flagship course for mastery.',
      color: 'text-purple-600'
    },
    'Archetypal Integration': {
      title: 'Archetypal Integration 💪',
      description: 'Solid progress; you balance conscious and unconscious for resilient growth.',
      recommendation: 'Deepen with case studies: Read our transformation blogs. Consider the $197 Intensive for tactics.',
      color: 'text-blue-600'
    },
    'Individuation Awakening': {
      title: 'Individuation Awakening 🌱',
      description: 'You recognize the call to wholeness, but integration is lacking – AI disruptions amplify inner conflicts.',
      recommendation: 'Archetype exploration: Identify your dominant archetype. Newsletter for weekly tips.',
      color: 'text-yellow-600'
    },
    'Shadow Dominance': {
      title: 'Shadow Dominance 🌑',
      description: 'Your unconscious overshadows your potential – midlife feels like a trap. (Jung: Shadow work needed.)',
      recommendation: 'Start with shadow exercises: Journal rejected desires. View Phase 1 content (AI anxiety videos).',
      color: 'text-red-600'
    }
  };
  return results[resultType as keyof typeof results];
};

export const getRecommendations = (categoryScores: Record<string, number>): string[] => {
  const recommendations: string[] = [];
  
  Object.entries(categoryScores).forEach(([category, score]) => {
    if (score < 3.5) {
      switch (category) {
        case 'economic_liberation':
          recommendations.push('💰 Economic Liberation: Focus on building diversified income streams. Start exploring AI-powered entrepreneurship opportunities. Consider shadow work around financial fears.');
          break;
        case 'existential_liberation':
          recommendations.push('🧘 Existential Liberation: Begin daily self-reflection practices. Journal about rejected parts of yourself. Seek alignment between daily actions and deeper purpose.');
          break;
        case 'geographic_liberation':
          recommendations.push('🌍 Geographic Liberation: Explore location-independent work options. Examine what truly ties you to your current location. Practice embracing change and uncertainty.');
          break;
      }
    }
  });
  
  // Add positive recommendations for high scores
  Object.entries(categoryScores).forEach(([category, score]) => {
    if (score >= 4.5) {
      switch (category) {
        case 'economic_liberation':
          recommendations.push('✅ Excellent Economic Liberation! Your financial sovereignty is strong – use this as foundation for deeper work.');
          break;
        case 'existential_liberation':
          recommendations.push('🌟 Outstanding Existential Alignment! You\'re living authentically – share your wisdom with others.');
          break;
        case 'geographic_liberation':
          recommendations.push('🚀 Superior Geographic Freedom! You\'ve transcended location limitations – explore new horizons.');
          break;
      }
    }
  });
  
  if (recommendations.length === 0) {
    recommendations.push('🎉 Well-balanced sovereignty across all dimensions! Continue your individuation journey with confidence.');
  }
  
  return recommendations;
};
