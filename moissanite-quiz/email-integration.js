/**
 * Email and Customer Integration for Moissanite Quiz
 * Handles email collection, Klaviyo integration, and customer data
 */

class MoissaniteQuizIntegration {
  constructor() {
    this.baseUrl = 'https://moissaniteengagementrings.com.au';
    this.klaviyoPublicKey = 'YOUR_KLAVIYO_PUBLIC_KEY'; // Replace with actual key
  }

  /**
   * Submit quiz results and handle all integrations
   */
  async submitQuizResults(email, answers, recommendation) {
    try {
      // 1. Send to Klaviyo for email marketing
      await this.sendToKlaviyo(email, answers, recommendation);
      
      // 2. Send welcome email with results
      await this.sendResultsEmail(email, recommendation);
      
      // 3. Store for analytics
      this.storeAnalytics(answers, recommendation);
      
      return { success: true };
    } catch (error) {
      console.error('Integration error:', error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Send quiz data to Klaviyo for email marketing
   */
  async sendToKlaviyo(email, answers, recommendation) {
    try {
      const klaviyoData = {
        token: this.klaviyoPublicKey,
        event: 'Moissanite Quiz Completed',
        customer_properties: {
          $email: email,
          personality_type: recommendation.personalityProfile.title,
          recommended_stone: recommendation.stone,
          recommended_metal: recommendation.metal,
          recommended_style: recommendation.style,
          budget_range: recommendation.budget,
          quiz_completion_date: new Date().toISOString()
        },
        properties: {
          quiz_answers: answers,
          ring_recommendation: recommendation.ringName,
          stone_preference: answers.stone_preference,
          budget_range: answers.budget_range,
          lifestyle: answers.lifestyle,
          personality_type: answers.personality_type,
          recommended_products: recommendation.productLinks,
          showroom_interest: true
        }
      };

      const response = await fetch('https://a.klaviyo.com/api/track', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(klaviyoData)
      });

      if (!response.ok) {
        throw new Error(`Klaviyo API error: ${response.status}`);
      }

      console.log('Successfully sent quiz data to Klaviyo');
      return true;
    } catch (error) {
      console.error('Klaviyo integration error:', error);
      return false;
    }
  }

  /**
   * Send results email to customer
   */
  async sendResultsEmail(email, recommendation) {
    try {
      // This would typically integrate with your email service
      // For now, we'll use a simple mailto link or service like EmailJS
      
      const emailSubject = encodeURIComponent('Your Perfect Ring Match from Moissanite Engagement Rings');
      const emailBody = encodeURIComponent(`
Hi there!

Thank you for taking our ring finder quiz! Based on your answers, we've found your perfect match:

🔸 RECOMMENDED RING: ${recommendation.ringName}
🔸 STYLE: ${recommendation.style}
🔸 PERSONALITY MATCH: ${recommendation.personalityProfile.title}

WHY THIS RING?
${recommendation.reasoning.map(r => `• ${r.aspect}: ${r.explanation}`).join('\n')}

NEXT STEPS:
1. Browse similar rings: ${recommendation.productLinks[0]}
2. Book a showroom consultation: ${recommendation.showroomBookingLink}
3. Call us directly: (03) 9999 9999

Our Melbourne showroom experts are ready to help you create the perfect ring with our lifetime warranty and ethical guarantee.

Best regards,
The Moissanite Engagement Rings Team
${this.baseUrl}
      `);

      // Option 1: Use EmailJS (requires setup)
      // await this.sendViaEmailJS(email, emailSubject, emailBody);
      
      // Option 2: Server-side email (recommended for production)
      // await this.sendViaServer(email, recommendation);
      
      console.log('Results email would be sent to:', email);
      return true;
    } catch (error) {
      console.error('Email sending error:', error);
      return false;
    }
  }

  /**
   * Store quiz analytics for business insights
   */
  storeAnalytics(answers, recommendation) {
    try {
      const analyticsData = {
        timestamp: new Date().toISOString(),
        quiz_version: '1.0',
        answers: answers,
        recommendation: {
          stone_type: recommendation.stone,
          metal_type: recommendation.metal,
          style_type: recommendation.style,
          budget_range: recommendation.budget,
          personality_type: recommendation.personalityProfile.title
        },
        user_agent: navigator.userAgent,
        page_url: window.location.href
      };

      // Store in localStorage for now (in production, send to analytics service)
      const existingAnalytics = JSON.parse(localStorage.getItem('quiz_analytics') || '[]');
      existingAnalytics.push(analyticsData);
      
      // Keep only last 100 entries to avoid storage bloat
      if (existingAnalytics.length > 100) {
        existingAnalytics.splice(0, existingAnalytics.length - 100);
      }
      
      localStorage.setItem('quiz_analytics', JSON.stringify(existingAnalytics));
      
      console.log('Analytics stored successfully');
    } catch (error) {
      console.error('Analytics storage error:', error);
    }
  }

  /**
   * Track specific events for remarketing
   */
  trackEvent(eventName, properties = {}) {
    try {
      // Google Analytics 4
      if (typeof gtag !== 'undefined') {
        gtag('event', eventName, {
          custom_parameter_1: properties.stone_preference,
          custom_parameter_2: properties.budget_range,
          custom_parameter_3: properties.personality_type,
          value: properties.estimated_value || 0
        });
      }

      // Facebook Pixel
      if (typeof fbq !== 'undefined') {
        fbq('track', eventName, properties);
      }

      // Additional tracking services can be added here
      console.log('Event tracked:', eventName, properties);
    } catch (error) {
      console.error('Event tracking error:', error);
    }
  }

  /**
   * Create customer segments for targeted marketing
   */
  createCustomerSegment(answers) {
    const segments = [];

    // Budget segments
    if (answers.budget_range === 'luxury') segments.push('high_value_customer');
    if (answers.budget_range === 'budget') segments.push('value_conscious');

    // Stone preference segments
    if (answers.stone_preference === 'moissanite') segments.push('moissanite_lover');
    if (answers.stone_preference === 'lab_diamond') segments.push('lab_diamond_interested');

    // Lifestyle segments
    if (answers.lifestyle === 'active') segments.push('active_lifestyle');
    if (answers.lifestyle === 'professional') segments.push('professional');

    // Urgency segments
    if (answers.timeline && answers.timeline === 'urgent') segments.push('urgent_buyer');

    return segments;
  }

  /**
   * Generate retargeting data for ad platforms
   */
  generateRetargetingData(recommendation) {
    return {
      content_category: 'engagement_rings',
      content_ids: recommendation.productLinks.map(link => 
        link.split('/').pop().replace('.html', '')
      ),
      content_type: 'product',
      currency: 'AUD',
      value: this.estimateValue(recommendation.budget),
      search_string: `${recommendation.stone} ${recommendation.metal} ${recommendation.style}`.toLowerCase(),
      custom_data: {
        stone_type: recommendation.stone,
        metal_type: recommendation.metal,
        style_preference: recommendation.style,
        personality_match: recommendation.personalityProfile.title
      }
    };
  }

  /**
   * Estimate numeric value from budget range for tracking
   */
  estimateValue(budgetRange) {
    const budgetMap = {
      'Under $1,500': 1000,
      '$1,500 - $3,000': 2250,
      '$3,000 - $6,000': 4500,
      '$6,000+': 8000
    };
    return budgetMap[budgetRange] || 2000;
  }

  /**
   * Setup automatic email follow-up sequence
   */
  setupFollowUpSequence(email, recommendation) {
    // This would typically integrate with your email marketing platform
    const followUpEvents = [
      {
        delay: 1, // 1 day
        event: 'quiz_followup_1',
        message: 'Still thinking about your perfect ring?'
      },
      {
        delay: 3, // 3 days
        event: 'quiz_followup_2', 
        message: 'Book a consultation to see your recommended rings'
      },
      {
        delay: 7, // 1 week
        event: 'quiz_followup_3',
        message: 'Special offer on your recommended ring style'
      }
    ];

    // In production, these would be scheduled in your email platform
    console.log('Follow-up sequence would be scheduled for:', email, followUpEvents);
  }
}

// Initialize the integration
const moissaniteIntegration = new MoissaniteQuizIntegration();

// Export for use in quiz
window.MoissaniteQuizIntegration = MoissaniteQuizIntegration;