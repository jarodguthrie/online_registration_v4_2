/**
 * Ring Quiz Shopify API Integration
 * This file handles all Shopify-specific API calls and integrations
 */

class RingQuizShopifyAPI {
  constructor() {
    this.shopDomain = window.location.hostname;
    this.accessToken = null; // This would be set from Shopify settings
  }

  /**
   * Submit quiz results and create customer
   */
  async submitQuiz(email, answers) {
    try {
      // Create the recommendation
      const recommendation = this.calculateRecommendation(answers);
      
      // Create Shopify customer
      await this.createOrUpdateCustomer(email, recommendation);
      
      // Send to Klaviyo
      await this.sendToKlaviyo(email, recommendation, answers);
      
      // Generate results token and store
      const token = this.generateResultsToken();
      await this.storeQuizResults(token, {
        email,
        answers,
        recommendation,
        timestamp: new Date().toISOString()
      });

      // Send email notification (if email service is configured)
      await this.sendResultsEmail(email, recommendation, token);

      return { success: true, token };
    } catch (error) {
      console.error('Quiz submission error:', error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Retrieve quiz results by token
   */
  async getResults(token) {
    try {
      const results = localStorage.getItem(`ring_quiz_${token}`);
      if (results) {
        return { success: true, recommendation: JSON.parse(results).recommendation };
      }
      return { success: false, error: 'Results not found' };
    } catch (error) {
      return { success: false, error: 'Error retrieving results' };
    }
  }

  /**
   * Calculate ring recommendation based on quiz answers
   */
  calculateRecommendation(answers) {
    const personalityType = answers.personality_type || 'traditional';
    const skinTone = answers.skin_tone || 'fair';
    const colorPref = answers.color_preference || 'neutral';
    const attentionPref = answers.attention_preference || 'subtle';
    const lifestyle = answers.lifestyle || 'professional';

    // Style mapping
    const styles = {
      traditional: { name: "Classic Solitaire", tags: ["solitaire", "classic", "traditional"] },
      modern: { name: "Contemporary Halo", tags: ["halo", "modern", "contemporary"] },
      artistic: { name: "Vintage Art Deco", tags: ["vintage", "art-deco", "unique"] },
      sophisticated: { name: "Three-Stone", tags: ["three-stone", "elegant", "sophisticated"] }
    };

    // Metal mapping
    const metals = {
      fair: { name: "White Gold", tags: ["white-gold", "platinum", "silver"] },
      medium: { name: "Rose Gold", tags: ["rose-gold", "pink-gold"] },
      tan: { name: "Yellow Gold", tags: ["yellow-gold", "gold"] },
      deep: { name: "Platinum", tags: ["platinum", "white-gold"] }
    };

    // Stone mapping
    const stones = {
      neutral: { name: "Diamond", tags: ["diamond", "clear", "white"] },
      warm: { name: "Morganite", tags: ["morganite", "pink", "peach"] },
      cool: { name: "Sapphire", tags: ["sapphire", "blue", "cool"] },
      vibrant: { name: "Emerald", tags: ["emerald", "green", "colorful"] }
    };

    const style = styles[personalityType];
    const metal = metals[skinTone];
    const stone = stones[colorPref];

    // Size based on attention preference
    const sizeMap = {
      loves_attention: "1.5-2.0 carat",
      some_attention: "1.0-1.25 carat", 
      subtle: "0.75-1.0 carat",
      private: "0.5-0.75 carat"
    };

    // Personality profiles
    const profiles = {
      traditional: {
        title: "The Timeless Romantic",
        description: "Values lasting beauty and classic elegance. Appreciates heritage and traditional craftsmanship.",
        traits: ["Classic", "Elegant", "Traditional", "Romantic"]
      },
      modern: {
        title: "The Contemporary Trendsetter", 
        description: "Loves current styles and innovative designs. Confident and fashion-forward.",
        traits: ["Modern", "Trendy", "Confident", "Fashion-Forward"]
      },
      artistic: {
        title: "The Creative Soul",
        description: "Values uniqueness and self-expression through artistic, one-of-a-kind pieces.",
        traits: ["Creative", "Unique", "Artistic", "Expressive"]
      },
      sophisticated: {
        title: "The Refined Connoisseur",
        description: "Has impeccable taste and appreciates luxury, quality, and subtle elegance.",
        traits: ["Sophisticated", "Elegant", "Refined", "Quality-Focused"]
      }
    };

    return {
      ringName: `${style.name} in ${metal.name}`,
      style: style.name,
      personalityMatch: profiles[personalityType].title,
      stone: `${sizeMap[attentionPref]} ${stone.name}`,
      stoneDescription: this.getStoneDescription(stone.name),
      metal: metal.name,
      metalDescription: this.getMetalDescription(metal.name),
      setting: style.name,
      settingDescription: this.getStyleDescription(style.name),
      image: this.getStyleImage(style.name),
      priceRange: this.calculatePriceRange(style.name, stone.name, sizeMap[attentionPref]),
      personalityProfile: profiles[personalityType],
      searchTags: [...style.tags, ...metal.tags, ...stone.tags],
      reasoning: this.generateReasoning(personalityType, style, metal, stone, sizeMap[attentionPref]),
      shoppingTips: this.getShoppingTips(lifestyle)
    };
  }

  /**
   * Create or update Shopify customer
   */
  async createOrUpdateCustomer(email, recommendation) {
    try {
      // First, check if customer exists
      const existingCustomer = await this.findCustomerByEmail(email);
      
      if (existingCustomer) {
        // Update existing customer with quiz data
        return await this.updateCustomerTags(existingCustomer.id, recommendation);
      } else {
        // Create new customer
        return await this.createCustomer(email, recommendation);
      }
    } catch (error) {
      console.error('Customer creation/update error:', error);
    }
  }

  /**
   * Find customer by email using Shopify Storefront API
   */
  async findCustomerByEmail(email) {
    // This would require customer account API access
    // For now, we'll assume customer doesn't exist
    return null;
  }

  /**
   * Create new customer using Shopify Customer API
   */
  async createCustomer(email, recommendation) {
    const customerData = {
      email: email,
      tags: [
        'ring-quiz-participant',
        recommendation.style.toLowerCase().replace(/\s+/g, '-'),
        recommendation.metal.toLowerCase().replace(/\s+/g, '-'),
        recommendation.personalityMatch.toLowerCase().replace(/\s+/g, '-')
      ].join(','),
      note: `Ring Quiz Results: ${recommendation.ringName}. Completed on ${new Date().toLocaleDateString()}`,
      marketing_opt_in_level: 'single_opt_in'
    };

    // This would need to be handled server-side due to CORS restrictions
    // For now, we'll store in localStorage and handle via webhook
    localStorage.setItem(`pending_customer_${email}`, JSON.stringify(customerData));
    return customerData;
  }

  /**
   * Send data to Klaviyo
   */
  async sendToKlaviyo(email, recommendation, answers) {
    try {
      // Get Klaviyo public key from theme settings
      const klaviyoKey = window.klaviyo_public_key || '{{ settings.klaviyo_public_key }}';
      
      if (!klaviyoKey) {
        console.warn('Klaviyo public key not configured');
        return;
      }

      const klaviyoData = {
        token: klaviyoKey,
        event: 'Ring Quiz Completed',
        customer_properties: {
          $email: email,
          ring_style_preference: recommendation.style,
          metal_preference: recommendation.metal,
          stone_preference: recommendation.stone,
          personality_type: recommendation.personalityMatch,
          price_range_interest: recommendation.priceRange
        },
        properties: {
          quiz_answers: answers,
          recommendation: recommendation,
          quiz_completion_date: new Date().toISOString(),
          recommended_ring_name: recommendation.ringName,
          recommended_style: recommendation.style,
          recommended_metal: recommendation.metal,
          recommended_stone: recommendation.stone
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

      console.log('Successfully sent data to Klaviyo');
      return true;
    } catch (error) {
      console.error('Error sending to Klaviyo:', error);
      return false;
    }
  }

  /**
   * Generate results token
   */
  generateResultsToken() {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
  }

  /**
   * Store quiz results
   */
  async storeQuizResults(token, data) {
    localStorage.setItem(`ring_quiz_${token}`, JSON.stringify(data));
    // Also store a reference for cleanup
    const tokens = JSON.parse(localStorage.getItem('ring_quiz_tokens') || '[]');
    tokens.push({ token, timestamp: Date.now() });
    localStorage.setItem('ring_quiz_tokens', JSON.stringify(tokens));
    
    // Clean up old results (older than 7 days)
    this.cleanupOldResults();
  }

  /**
   * Clean up old quiz results
   */
  cleanupOldResults() {
    try {
      const tokens = JSON.parse(localStorage.getItem('ring_quiz_tokens') || '[]');
      const weekAgo = Date.now() - (7 * 24 * 60 * 60 * 1000);
      
      const validTokens = tokens.filter(item => {
        if (item.timestamp < weekAgo) {
          localStorage.removeItem(`ring_quiz_${item.token}`);
          return false;
        }
        return true;
      });
      
      localStorage.setItem('ring_quiz_tokens', JSON.stringify(validTokens));
    } catch (error) {
      console.error('Error cleaning up old results:', error);
    }
  }

  /**
   * Send results email (would need backend implementation)
   */
  async sendResultsEmail(email, recommendation, token) {
    // This would typically be handled by a backend service
    console.log(`Results email should be sent to ${email} with token ${token}`);
    return true;
  }

  /**
   * Search for recommended products based on recommendation
   */
  async searchProducts(recommendation) {
    try {
      const searchQuery = recommendation.searchTags.join(' OR ');
      const response = await fetch(`/search/suggest.json?q=${encodeURIComponent(searchQuery)}&resources[type]=product&resources[limit]=12`);
      
      if (!response.ok) {
        throw new Error(`Product search failed: ${response.status}`);
      }

      const data = await response.json();
      return data.resources?.results?.products || [];
    } catch (error) {
      console.error('Product search error:', error);
      return [];
    }
  }

  // Helper methods for generating descriptions
  getStoneDescription(stone) {
    const descriptions = {
      "Diamond": "Classic brilliance that goes with everything",
      "Morganite": "Soft peach-pink stone with romantic warmth", 
      "Sapphire": "Deep blue sophistication with royal elegance",
      "Emerald": "Rich green stone that makes a bold statement"
    };
    return descriptions[stone] || "Beautiful gemstone choice";
  }

  getMetalDescription(metal) {
    const descriptions = {
      "White Gold": "Complements cool undertones beautifully",
      "Rose Gold": "Warm pink tones that enhance medium skin",
      "Yellow Gold": "Classic gold that enhances warm undertones", 
      "Platinum": "Luxurious and durable, stunning on all skin tones"
    };
    return descriptions[metal] || "Beautiful metal choice";
  }

  getStyleDescription(style) {
    const descriptions = {
      "Classic Solitaire": "Timeless elegance with a single diamond in traditional setting",
      "Contemporary Halo": "Modern design with center stone surrounded by smaller diamonds",
      "Vintage Art Deco": "Unique geometric patterns with artistic flair from the 1920s era",
      "Three-Stone": "Elegant design representing past, present, and future"
    };
    return descriptions[style] || "Beautiful ring style";
  }

  getStyleImage(style) {
    // These would be actual images in your Shopify assets
    const images = {
      "Classic Solitaire": "/assets/ring-solitaire.jpg",
      "Contemporary Halo": "/assets/ring-halo.jpg", 
      "Vintage Art Deco": "/assets/ring-vintage.jpg",
      "Three-Stone": "/assets/ring-three-stone.jpg"
    };
    return images[style] || "/assets/ring-placeholder.jpg";
  }

  calculatePriceRange(style, stone, size) {
    // Simple price calculation based on style and stone
    let basePrice = 2000;
    
    if (style.includes("Halo")) basePrice += 1000;
    if (style.includes("Three-Stone")) basePrice += 1500;
    if (stone === "Emerald" || stone === "Sapphire") basePrice += 500;
    if (size.includes("1.5") || size.includes("2.0")) basePrice += 2000;
    
    const highPrice = Math.round(basePrice * 1.8);
    return `$${basePrice.toLocaleString()} - $${highPrice.toLocaleString()}`;
  }

  generateReasoning(personalityType, style, metal, stone, size) {
    return [
      {
        aspect: "Style Choice",
        explanation: `The ${style.name} perfectly matches their ${personalityType} personality, offering the right balance of elegance and personal expression.`
      },
      {
        aspect: "Metal Selection", 
        explanation: `${metal.name} was chosen to complement their skin tone and enhance their natural beauty.`
      },
      {
        aspect: "Stone Selection",
        explanation: `${stone.name} reflects their color preferences and personality, creating the perfect centerpiece.`
      },
      {
        aspect: "Size Consideration",
        explanation: `The ${size} stone size aligns perfectly with their comfort level and lifestyle preferences.`
      }
    ];
  }

  getShoppingTips(lifestyle) {
    const baseTips = [
      "Consider having the ring professionally sized for the perfect fit",
      "Ask about certification for the center stone to ensure quality",
      "Inquire about warranty and maintenance services"
    ];

    const lifestyleTips = {
      active: ["Choose a lower profile setting for active lifestyles", "Consider platinum or white gold for durability"],
      professional: ["Opt for classic styles that work in professional settings", "Consider the ring's appearance under office lighting"],
      creative: ["Don't be afraid to choose unique or artistic designs", "Consider mixed metals for an artistic touch"],
      glamorous: ["Larger stones and elaborate settings work well", "Consider additional side stones for extra sparkle"]
    };

    return [...baseTips, ...(lifestyleTips[lifestyle] || [])];
  }
}

// Initialize the API
window.RingQuizAPI = new RingQuizShopifyAPI();

// Export functions for global access
window.submitRingQuiz = (email, answers) => window.RingQuizAPI.submitQuiz(email, answers);
window.getQuizResults = (token) => window.RingQuizAPI.getResults(token);
window.searchRecommendedProducts = (recommendation) => window.RingQuizAPI.searchProducts(recommendation);