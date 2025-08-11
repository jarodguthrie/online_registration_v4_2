import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Heart, Sparkles, Diamond, Users } from "lucide-react";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-amber-50">
      {/* Header */}
      <header className="py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex justify-center items-center gap-3 mb-4">
            <Diamond className="w-8 h-8 text-rose-500" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent">
              Ring Match
            </h1>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover the perfect engagement ring based on your partner's unique personality
          </p>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Find the Perfect Ring for Your 
            <span className="bg-gradient-to-r from-rose-600 to-amber-600 bg-clip-text text-transparent"> Perfect Match</span>
          </h2>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            Our psychology-based quiz analyzes personality traits and lifestyle preferences to recommend 
            the ideal engagement ring that reflects who they truly are.
          </p>
          
          <Button 
            onClick={() => navigate("/quiz")}
            size="lg"
            className="bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-600 hover:to-amber-600 text-white px-12 py-6 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            <Heart className="w-6 h-6 mr-3" />
            Start the Quiz
          </Button>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-white/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-16 text-gray-900">
            How It Works
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-rose-100 to-rose-200 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="w-8 h-8 text-rose-600" />
                </div>
                <h4 className="text-xl font-semibold mb-4 text-gray-900">Personality Analysis</h4>
                <p className="text-gray-600 leading-relaxed">
                  Answer thoughtful questions about lifestyle, preferences, and personality traits to build a comprehensive profile.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-amber-100 to-amber-200 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Sparkles className="w-8 h-8 text-amber-600" />
                </div>
                <h4 className="text-xl font-semibold mb-4 text-gray-900">Smart Matching</h4>
                <p className="text-gray-600 leading-relaxed">
                  Our algorithm matches personality traits with ring styles, stone types, and metal colors based on psychology.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-rose-100 to-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Diamond className="w-8 h-8 text-rose-600" />
                </div>
                <h4 className="text-xl font-semibold mb-4 text-gray-900">Perfect Recommendation</h4>
                <p className="text-gray-600 leading-relaxed">
                  Get detailed ring specifications, visual representation, and purchasing options tailored to your partner.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-6 text-gray-900">
            Ready to Find the Perfect Ring?
          </h3>
          <p className="text-lg text-gray-600 mb-8">
            Take our 5-minute quiz and discover a ring as unique as your love story.
          </p>
          <Button 
            onClick={() => navigate("/quiz")}
            size="lg"
            className="bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-600 hover:to-amber-600 text-white px-10 py-5 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            Begin Quiz Now
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex justify-center items-center gap-3 mb-4">
            <Diamond className="w-6 h-6 text-rose-400" />
            <span className="text-xl font-semibold">Ring Match</span>
          </div>
          <p className="text-gray-400">© 2025 Ring Match. Finding perfect rings for perfect matches.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;