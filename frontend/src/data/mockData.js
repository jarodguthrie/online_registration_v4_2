// Mock data for quiz questions and ring recommendations

export const quizQuestions = [
  {
    id: "personality_type",
    question: "How would you describe your partner's overall personality?",
    description: "Think about how they interact with the world around them",
    options: [
      {
        label: "Classic and Traditional",
        value: "traditional",
        description: "Appreciates timeless elegance, values heritage and established ways"
      },
      {
        label: "Modern and Trendy",
        value: "modern",
        description: "Loves contemporary styles, follows current trends and innovations"
      },
      {
        label: "Artistic and Unique",
        value: "artistic",
        description: "Values creativity, uniqueness, and self-expression"
      },
      {
        label: "Sophisticated and Elegant",
        value: "sophisticated",
        description: "Refined taste, appreciates luxury and subtle beauty"
      }
    ]
  },
  {
    id: "social_preference",
    question: "How does your partner prefer to celebrate special occasions?",
    description: "This helps us understand their comfort with attention and display",
    options: [
      {
        label: "Big, Grand Celebrations",
        value: "grand",
        description: "Loves being the center of attention, enjoys elaborate parties and public displays"
      },
      {
        label: "Intimate Gatherings",
        value: "intimate",
        description: "Prefers smaller groups, meaningful conversations with close friends and family"
      },
      {
        label: "Private, Just Us Two",
        value: "private",
        description: "Values personal moments, prefers quiet and romantic settings"
      },
      {
        label: "Spontaneous Adventures",
        value: "adventurous",
        description: "Likes surprises, unique experiences, and unconventional celebrations"
      }
    ]
  },
  {
    id: "style_preference",
    question: "Which best describes your partner's fashion sense?",
    description: "Their clothing style often reflects their jewelry preferences",
    options: [
      {
        label: "Minimalist and Clean",
        value: "minimalist",
        description: "Simple lines, neutral colors, quality over quantity"
      },
      {
        label: "Bold and Statement-Making",
        value: "bold",
        description: "Eye-catching pieces, vibrant colors, loves to stand out"
      },
      {
        label: "Romantic and Feminine",
        value: "romantic",
        description: "Soft textures, floral patterns, delicate details"
      },
      {
        label: "Edgy and Alternative",
        value: "edgy",
        description: "Unique pieces, mixed metals, unconventional combinations"
      }
    ]
  },
  {
    id: "lifestyle",
    question: "What best describes your partner's lifestyle?",
    description: "This affects the practical aspects of ring choice",
    options: [
      {
        label: "Active and Outdoorsy",
        value: "active",
        description: "Enjoys sports, hiking, working with hands, needs durable pieces"
      },
      {
        label: "Professional and Polished",
        value: "professional",
        description: "Office environment, formal meetings, appreciates classic elegance"
      },
      {
        label: "Creative and Artistic",
        value: "creative",
        description: "Works in arts, values self-expression, appreciates unique designs"
      },
      {
        label: "Social and Glamorous",
        value: "glamorous",
        description: "Attends events, enjoys luxury, comfortable being noticed"
      }
    ]
  },
  {
    id: "attention_preference",
    question: "How does your partner feel about being the center of attention?",
    description: "This influences the size and prominence of the stone",
    options: [
      {
        label: "Loves Being Noticed",
        value: "loves_attention",
        description: "Confident, enjoys compliments, comfortable with large statement pieces"
      },
      {
        label: "Enjoys Some Attention",
        value: "some_attention",
        description: "Appreciates beauty but prefers moderate recognition"
      },
      {
        label: "Prefers Subtlety",
        value: "subtle",
        description: "Values understated elegance, prefers pieces that whisper rather than shout"
      },
      {
        label: "Very Private Person",
        value: "private",
        description: "Dislikes attention, prefers meaningful pieces that are personally significant"
      }
    ]
  },
  {
    id: "skin_tone",
    question: "What best describes your partner's skin tone?",
    description: "This helps determine the most flattering metal color",
    options: [
      {
        label: "Fair/Light Skin",
        value: "fair",
        description: "Light complexion, often looks great in silver tones"
      },
      {
        label: "Medium/Olive Skin",
        value: "medium",
        description: "Medium complexion with warm or cool undertones"
      },
      {
        label: "Tan/Golden Skin",
        value: "tan",
        description: "Warm, golden complexion that complements gold beautifully"
      },
      {
        label: "Deep/Dark Skin",
        value: "deep",
        description: "Rich, deep complexion that looks stunning with both warm and cool metals"
      }
    ]
  },
  {
    id: "color_preference",
    question: "What's your partner's favorite type of colors?",
    description: "This influences the gemstone selection",
    options: [
      {
        label: "Classic and Neutral",
        value: "neutral",
        description: "Whites, creams, grays, timeless and versatile"
      },
      {
        label: "Warm and Rich",
        value: "warm",
        description: "Golds, roses, warm reds, cozy and inviting"
      },
      {
        label: "Cool and Serene",
        value: "cool",
        description: "Blues, greens, purples, calming and sophisticated"
      },
      {
        label: "Vibrant and Bold",
        value: "vibrant",
        description: "Bright colors, high contrast, energetic and exciting"
      }
    ]
  },
  {
    id: "value_priority",
    question: "What matters most to your partner when it comes to meaningful items?",
    description: "This helps us understand their priorities in ring selection",
    options: [
      {
        label: "Sentimental Value",
        value: "sentimental",
        description: "The story and meaning behind something matters more than its cost"
      },
      {
        label: "Quality and Craftsmanship",
        value: "quality",
        description: "Appreciates fine materials, expert workmanship, and lasting value"
      },
      {
        label: "Uniqueness and Rarity",
        value: "unique",
        description: "Values one-of-a-kind pieces, rare finds, and distinctive designs"
      },
      {
        label: "Beauty and Aesthetics",
        value: "beauty",
        description: "Visual appeal is paramount, loves things that are simply beautiful"
      }
    ]
  }
];

// Ring recommendation data
const ringStyles = {
  traditional: {
    style: "Classic Solitaire",
    description: "Timeless elegance with a single diamond in a traditional setting"
  },
  modern: {
    style: "Contemporary Halo",
    description: "Modern design with a center stone surrounded by smaller diamonds"
  },
  artistic: {
    style: "Vintage Art Deco",
    description: "Unique geometric patterns with artistic flair from the 1920s era"
  },
  sophisticated: {
    style: "Three-Stone",
    description: "Elegant design representing past, present, and future"
  }
};

const metals = {
  fair: { metal: "White Gold", description: "Complements cool undertones beautifully" },
  medium: { metal: "Rose Gold", description: "Warm pink tones that enhance medium skin" },
  tan: { metal: "Yellow Gold", description: "Classic gold that enhances warm undertones" },
  deep: { metal: "Platinum", description: "Luxurious and durable, stunning on all skin tones" }
};

const stones = {
  neutral: { stone: "Diamond", description: "Classic brilliance that goes with everything" },
  warm: { stone: "Morganite", description: "Soft peach-pink stone with romantic warmth" },
  cool: { stone: "Sapphire", description: "Deep blue sophistication with royal elegance" },
  vibrant: { stone: "Emerald", description: "Rich green stone that makes a bold statement" }
};

// Mock ring images - you can replace these with actual ring images
const ringImages = {
  "Classic Solitaire": "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=400&fit=crop",
  "Contemporary Halo": "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop",
  "Vintage Art Deco": "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=400&h=400&fit=crop",
  "Three-Stone": "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=400&h=400&fit=crop"
};

export const calculateRingRecommendation = (answers) => {
  // Determine ring style based on personality
  const personalityType = answers.personality_type || 'traditional';
  const styleInfo = ringStyles[personalityType];
  
  // Determine metal based on skin tone
  const skinTone = answers.skin_tone || 'fair';
  const metalInfo = metals[skinTone];
  
  // Determine stone based on color preference
  const colorPref = answers.color_preference || 'neutral';
  const stoneInfo = stones[colorPref];
  
  // Determine stone size based on attention preference
  const attentionPref = answers.attention_preference || 'subtle';
  let stoneSize = "1.0 carat";
  if (attentionPref === "loves_attention") stoneSize = "1.5-2.0 carat";
  else if (attentionPref === "some_attention") stoneSize = "1.0-1.25 carat";
  else if (attentionPref === "subtle") stoneSize = "0.75-1.0 carat";
  else stoneSize = "0.5-0.75 carat";

  // Generate personality profile
  const personalityProfiles = {
    traditional: {
      title: "The Timeless Romantic",
      description: "Your partner values lasting beauty and classic elegance. They appreciate things that have stood the test of time and believe in the power of tradition.",
      traits: ["Classic", "Elegant", "Traditional", "Romantic"]
    },
    modern: {
      title: "The Contemporary Trendsetter",
      description: "Your partner loves staying current with the latest styles and appreciates innovative designs. They're confident and enjoy modern aesthetics.",
      traits: ["Modern", "Trendy", "Confident", "Fashion-Forward"]
    },
    artistic: {
      title: "The Creative Soul",
      description: "Your partner is unique and values self-expression through beautiful, artistic pieces. They appreciate creativity and one-of-a-kind designs.",
      traits: ["Creative", "Unique", "Artistic", "Expressive"]
    },
    sophisticated: {
      title: "The Refined Connoisseur",
      description: "Your partner has impeccable taste and appreciates luxury and quality. They prefer subtle elegance over flashy displays.",
      traits: ["Sophisticated", "Elegant", "Refined", "Quality-Focused"]
    }
  };

  // Generate reasoning
  const reasoning = [
    {
      aspect: "Style Choice",
      explanation: `The ${styleInfo.style} perfectly matches their ${personalityType} personality, offering the right balance of elegance and personal expression.`
    },
    {
      aspect: "Metal Selection",
      explanation: `${metalInfo.metal} was chosen to complement their skin tone - ${metalInfo.description.toLowerCase()}.`
    },
    {
      aspect: "Stone Selection",
      explanation: `${stoneInfo.stone} reflects their color preferences and personality, providing ${stoneInfo.description.toLowerCase()}.`
    },
    {
      aspect: "Size Consideration",
      explanation: `The ${stoneSize} stone size aligns with their comfort level regarding attention and their lifestyle preferences.`
    }
  ];

  // Generate shopping tips
  const shoppingTips = [
    "Consider having the ring professionally sized for the perfect fit",
    "Ask about certification for the center stone to ensure quality and authenticity",
    "Inquire about warranty and maintenance services for long-term care",
    "Consider the setting's durability for their lifestyle and daily activities",
    "Ask to see the ring in different lighting conditions before making a final decision"
  ];

  return {
    ringName: `${styleInfo.style} in ${metalInfo.metal}`,
    style: styleInfo.style,
    personalityMatch: personalityProfiles[personalityType].title,
    stone: `${stoneSize} ${stoneInfo.stone}`,
    stoneDescription: stoneInfo.description,
    metal: metalInfo.metal,
    metalDescription: metalInfo.description,
    setting: styleInfo.style,
    settingDescription: styleInfo.description,
    image: ringImages[styleInfo.style],
    priceRange: "$2,500 - $8,500",
    personalityProfile: personalityProfiles[personalityType],
    reasoning: reasoning,
    shoppingTips: shoppingTips
  };
};