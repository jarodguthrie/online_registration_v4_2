import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { 
  Diamond, 
  ArrowLeft, 
  Heart, 
  Sparkles, 
  ShoppingBag, 
  Share2,
  Star,
  Palette,
  Gem
} from "lucide-react";
import { calculateRingRecommendation } from "../data/mockData";

const Results = () => {
  const navigate = useNavigate();
  const [recommendation, setRecommendation] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const answers = JSON.parse(localStorage.getItem('quizAnswers') || '{}');
    if (Object.keys(answers).length === 0) {
      navigate('/quiz');
      return;
    }

    const result = calculateRingRecommendation(answers);
    setRecommendation(result);
    setLoading(false);
  }, [navigate]);

  if (loading || !recommendation) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-amber-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-rose-500 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600">Analyzing your answers...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-amber-50 py-8 px-4">
      {/* Header */}
      <header className="max-w-6xl mx-auto mb-8">
        <div className="flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={() => navigate("/quiz")}
            className="text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retake Quiz
          </Button>
          <div className="flex items-center gap-2">
            <Diamond className="w-6 h-6 text-rose-500" />
            <span className="text-xl font-semibold text-gray-900">Your Perfect Match</span>
          </div>
          <Button
            variant="outline"
            className="text-rose-600 border-rose-300 hover:bg-rose-50"
          >
            <Share2 className="w-4 h-4 mr-2" />
            Share
          </Button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-8">
        {/* Ring Image & Details */}
        <Card className="border-0 shadow-2xl bg-white/95 backdrop-blur-sm overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-rose-100 to-amber-100 text-center py-8">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Diamond className="w-12 h-12 text-rose-600" />
            </div>
            <CardTitle className="text-3xl font-bold text-gray-900">
              {recommendation.ringName}
            </CardTitle>
            <div className="flex justify-center gap-2 mt-4">
              <Badge variant="secondary" className="bg-rose-200 text-rose-800">
                {recommendation.style}
              </Badge>
              <Badge variant="secondary" className="bg-amber-200 text-amber-800">
                {recommendation.personalityMatch}
              </Badge>
            </div>
          </CardHeader>
          
          <CardContent className="p-8">
            {/* Ring Image */}
            <div className="relative mb-8 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-8 text-center">
              <img 
                src={recommendation.image} 
                alt={recommendation.ringName}
                className="w-64 h-64 object-contain mx-auto rounded-lg shadow-lg"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <div className="hidden w-64 h-64 bg-gradient-to-br from-rose-100 to-amber-100 rounded-lg items-center justify-center mx-auto">
                <Diamond className="w-24 h-24 text-rose-400" />
              </div>
              <div className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg">
                <Heart className="w-6 h-6 text-rose-500" />
              </div>
            </div>

            {/* Key Features */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3 p-4 bg-rose-50 rounded-lg">
                <Gem className="w-6 h-6 text-rose-600" />
                <div>
                  <span className="font-semibold text-gray-900">{recommendation.stone}</span>
                  <p className="text-sm text-gray-600">{recommendation.stoneDescription}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-amber-50 rounded-lg">
                <Palette className="w-6 h-6 text-amber-600" />
                <div>
                  <span className="font-semibold text-gray-900">{recommendation.metal}</span>
                  <p className="text-sm text-gray-600">{recommendation.metalDescription}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                <Sparkles className="w-6 h-6 text-gray-600" />
                <div>
                  <span className="font-semibold text-gray-900">{recommendation.setting}</span>
                  <p className="text-sm text-gray-600">{recommendation.settingDescription}</p>
                </div>
              </div>
            </div>

            {/* Price Range */}
            <div className="text-center p-6 bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-xl mb-6">
              <p className="text-sm text-gray-300 mb-2">Estimated Price Range</p>
              <p className="text-2xl font-bold">{recommendation.priceRange}</p>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button 
                size="lg" 
                className="w-full bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-600 hover:to-amber-600 text-white py-4"
              >
                <ShoppingBag className="w-5 h-5 mr-3" />
                View Similar Rings
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="w-full border-rose-300 text-rose-600 hover:bg-rose-50 py-4"
              >
                <Star className="w-5 h-5 mr-3" />
                Save to Favorites
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Analysis & Explanation */}
        <div className="space-y-6">
          {/* Personality Analysis */}
          <Card className="border-0 shadow-xl bg-white/95 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                <Heart className="w-6 h-6 text-rose-500" />
                Personality Match
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-lg text-gray-900 mb-2">
                    {recommendation.personalityProfile.title}
                  </h4>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    {recommendation.personalityProfile.description}
                  </p>
                </div>
                
                <Separator />
                
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Key Traits</h4>
                  <div className="flex flex-wrap gap-2">
                    {recommendation.personalityProfile.traits.map((trait, index) => (
                      <Badge key={index} variant="outline" className="border-rose-200 text-rose-700">
                        {trait}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Why This Ring */}
          <Card className="border-0 shadow-xl bg-white/95 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                <Sparkles className="w-6 h-6 text-amber-500" />
                Why This Ring?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recommendation.reasoning.map((reason, index) => (
                  <div key={index} className="p-4 bg-gray-50 rounded-lg">
                    <h5 className="font-semibold text-gray-900 mb-2">
                      {reason.aspect}
                    </h5>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {reason.explanation}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Additional Suggestions */}
          <Card className="border-0 shadow-xl bg-white/95 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <CardTitle className="text-2xl font-bold text-gray-900">
                Shopping Tips
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recommendation.shoppingTips.map((tip, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-rose-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold text-rose-600">{index + 1}</span>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">{tip}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="max-w-4xl mx-auto mt-12 text-center">
        <Card className="border-0 shadow-xl bg-gradient-to-r from-gray-900 to-gray-800 text-white">
          <CardContent className="p-8">
            <h3 className="text-2xl font-bold mb-4">Ready to Pop the Question?</h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Connect with our expert jewelers to create the perfect ring based on this recommendation.
            </p>
            <div className="flex gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-white text-gray-900 hover:bg-gray-100 px-8"
              >
                Find Jewelers
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-white text-white hover:bg-white hover:text-gray-900 px-8"
                onClick={() => navigate("/quiz")}
              >
                Take Quiz Again
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Results;