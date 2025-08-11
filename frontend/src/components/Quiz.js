import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import { ArrowLeft, ArrowRight, Diamond } from "lucide-react";
import { quizQuestions } from "../data/mockData";

const Quiz = () => {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selectedAnswer, setSelectedAnswer] = useState("");

  const handleAnswerSelect = (value) => {
    setSelectedAnswer(value);
  };

  const handleNext = () => {
    if (!selectedAnswer) return;
    
    const newAnswers = {
      ...answers,
      [quizQuestions[currentQuestion].id]: selectedAnswer
    };
    setAnswers(newAnswers);
    setSelectedAnswer("");

    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Quiz completed, save answers and navigate to results
      localStorage.setItem('quizAnswers', JSON.stringify(newAnswers));
      navigate("/results");
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setSelectedAnswer(answers[quizQuestions[currentQuestion - 1].id] || "");
    }
  };

  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-amber-50 py-8 px-4">
      {/* Header */}
      <header className="max-w-4xl mx-auto mb-8">
        <div className="flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
          <div className="flex items-center gap-2">
            <Diamond className="w-6 h-6 text-rose-500" />
            <span className="text-xl font-semibold text-gray-900">Ring Match Quiz</span>
          </div>
          <div className="text-sm text-gray-500">
            {currentQuestion + 1} of {quizQuestions.length}
          </div>
        </div>
        
        <div className="mt-6">
          <Progress value={progress} className="h-3 bg-gray-200" />
          <p className="text-center text-sm text-gray-600 mt-2">
            {Math.round(progress)}% Complete
          </p>
        </div>
      </header>

      {/* Quiz Question */}
      <div className="max-w-4xl mx-auto">
        <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm">
          <CardHeader className="text-center pb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-rose-100 to-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-rose-600">
                {currentQuestion + 1}
              </span>
            </div>
            <CardTitle className="text-2xl font-bold text-gray-900 leading-relaxed">
              {quizQuestions[currentQuestion].question}
            </CardTitle>
            {quizQuestions[currentQuestion].description && (
              <p className="text-gray-600 mt-3 text-lg">
                {quizQuestions[currentQuestion].description}
              </p>
            )}
          </CardHeader>
          
          <CardContent className="px-8 pb-8">
            <RadioGroup 
              value={selectedAnswer} 
              onValueChange={handleAnswerSelect}
              className="space-y-4"
            >
              {quizQuestions[currentQuestion].options.map((option, index) => (
                <div 
                  key={index}
                  className="flex items-start space-x-4 p-6 rounded-xl border-2 border-gray-200 hover:border-rose-300 hover:bg-rose-50/50 transition-all duration-300 cursor-pointer"
                  onClick={() => handleAnswerSelect(option.value)}
                >
                  <RadioGroupItem value={option.value} id={option.value} className="mt-1" />
                  <Label htmlFor={option.value} className="flex-1 cursor-pointer">
                    <div className="font-semibold text-gray-900 mb-2">
                      {option.label}
                    </div>
                    {option.description && (
                      <div className="text-gray-600 text-sm leading-relaxed">
                        {option.description}
                      </div>
                    )}
                  </Label>
                </div>
              ))}
            </RadioGroup>

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-12">
              <Button
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
                variant="outline"
                size="lg"
                className="px-8 py-3"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>

              <Button
                onClick={handleNext}
                disabled={!selectedAnswer}
                size="lg"
                className="bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-600 hover:to-amber-600 text-white px-8 py-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {currentQuestion === quizQuestions.length - 1 ? "See Results" : "Next"}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Quiz;