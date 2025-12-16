
// Mailchimp Service - via Backend API Route (CORS-safe)
export interface MailchimpSubscription {
  email: string;
  name: string;
  tags: string[];
  mergeFields?: Record<string, any>;
}

export async function addToMailchimp(subscription: MailchimpSubscription): Promise<boolean> {
  try {
    console.log('📮 Adding to Mailchimp via backend API...');
    console.log('📧 Email:', subscription.email);
    console.log('🏷️ Tags:', subscription.tags);

    const response = await fetch('/api/mailchimp', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(subscription)
    });

    const result = await response.json();

    if (response.ok && result.success) {
      console.log('✅ Successfully added to Mailchimp:', result);
      return true;
    } else {
      console.error('❌ Mailchimp subscription failed:', result.error);
      return false;
    }
  } catch (error) {
    console.error('❌ Mailchimp service error:', error);
    return false;
  }
}

// Sovereignty Scorecard specific tags
export function getSovereigntyTags(sovereigntyLevel: string, totalScore: number, maxScore: number): string[] {
  const scorePercentage = Math.round((totalScore / maxScore) * 100);
  
  const baseTags = [
    'Sovereignty Scorecard',
    'Jung Assessment',
    'Lead Generation',
    `Score: ${scorePercentage}%`,
    `Level: ${sovereigntyLevel}`
  ];

  // Score-based tags
  if (scorePercentage >= 81) {
    baseTags.push('High Sovereignty', 'Ready for Intensive', 'Premium Lead');
  } else if (scorePercentage >= 67) {
    baseTags.push('Medium Sovereignty', 'Needs Guidance', 'Potential Client');
  } else if (scorePercentage >= 41) {
    baseTags.push('Awakening', 'Early Journey', 'Newsletter Subscriber');
  } else {
    baseTags.push('Shadow Work Needed', 'Beginning Stage', 'Education Phase');
  }

  return baseTags;
}

export function getSovereigntyMergeFields(submission: any): Record<string, any> {
  const scorePercentage = Math.round((submission.totalScore / submission.maxScore) * 100);
  
  return {
    SSCORE: submission.totalScore,
    SMAXSCORE: submission.maxScore,
    SPERCENT: scorePercentage,
    SLEVEL: submission.sovereigntyLevel,
    SDATE: submission.timestamp || new Date().toISOString().split('T')[0],
    // Category Scores
    SECON: submission.categoryScores?.economic_liberation?.toFixed?.(1) ?? 'N/A',
    SEXIST: submission.categoryScores?.existential_liberation?.toFixed?.(1) ?? 'N/A',
    SGEO: submission.categoryScores?.geographic_liberation?.toFixed?.(1) ?? 'N/A'
  };
}
