import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useGame } from '@/contexts/GameContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, XCircle, ArrowLeft } from 'lucide-react';
import { getQuizzes, getQuizById, submitQuiz, Quiz } from '@/lib/api';
import { saveQuizResult } from '@/lib/quizStorage';

interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
  category: 'environment' | 'energy' | 'water' | 'waste' | 'biodiversity' | 'coding';
  difficulty: 'easy' | 'medium' | 'hard';
}

const Quiz = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { completeQuiz } = useGame();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Get category from URL params
  const category = searchParams.get('category') || 'environment';

  // Load quiz data from API
  useEffect(() => {
    const loadQuiz = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Always use fallback questions for now to ensure quizzes work
        console.log(`Loading ${category} quiz with fallback questions`);
        
        setQuiz({
          _id: `${category}-quiz`,
          title: getCategoryTitle(category),
          description: getCategoryDescription(category),
          category: category as any,
          totalPoints: 100,
          timeLimit: 30,
          questions: getFallbackQuestions(category)
        });
        
        // Try to load from API in background but don't block the UI
        try {
          const response = await getQuizzes(category);
          if (response.success && response.quizzes && response.quizzes.length > 0) {
            const categoryQuiz = response.quizzes.find(q => q.category === category) || response.quizzes[0];
            const quizResponse = await getQuizById(categoryQuiz._id);
            if (quizResponse.success && quizResponse.quiz && quizResponse.quiz.questions && quizResponse.quiz.questions.length > 0) {
              // Only update if we got valid questions from API
              setQuiz(quizResponse.quiz);
              console.log(`Successfully loaded ${category} quiz from API`);
            }
          }
        } catch (apiError) {
          console.log('API not available, using fallback questions:', apiError.message);
        }
      } catch (error) {
        console.error('Error loading quiz:', error);
        setError(`Error loading quiz. Please try again.`);
      } finally {
        setLoading(false);
      }
    };

    loadQuiz();
  }, [category]);

  // Helper functions for category-specific content
  const getCategoryTitle = (category: string): string => {
    const titles: { [key: string]: string } = {
      'environment': 'Environment & Climate Quiz',
      'energy': 'Energy & Resources Quiz',
      'water': 'Water Conservation Quiz',
      'waste': 'Waste & Recycling Quiz',
      'biodiversity': 'Biodiversity Quiz',
      'coding': 'Eco-Coding & Technology Quiz'
    };
    return titles[category] || 'Environmental Knowledge Quiz';
  };

  const getCategoryDescription = (category: string): string => {
    const descriptions: { [key: string]: string } = {
      'environment': 'Test your knowledge about climate change and environmental issues',
      'energy': 'Learn about renewable energy and resource conservation',
      'water': 'Water usage and conservation strategies',
      'waste': 'Understanding waste management and recycling',
      'biodiversity': 'Wildlife conservation and ecosystem protection',
      'coding': 'Sustainable programming and green technology'
    };
    return descriptions[category] || 'Test your knowledge about environmental issues';
  };

  // Fallback questions if API fails
  const getFallbackQuestions = (category: string): Question[] => {
    const allQuestions = [
    // Environment & Climate - 5 questions
    {
      id: 1,
      question: "What is the main cause of climate change?",
      options: [
        "Natural weather patterns",
        "Greenhouse gas emissions from human activities",
        "Solar radiation changes",
        "Ocean currents"
      ],
      correct: 1,
      explanation: "Human activities, especially burning fossil fuels, release greenhouse gases that trap heat in the atmosphere.",
      category: 'environment',
      difficulty: 'easy'
    },
    {
      id: 2,
      question: "What percentage of global warming is caused by human activities?",
      options: [
        "About 50%",
        "About 75%",
        "About 90%",
        "About 100%"
      ],
      correct: 2,
      explanation: "Scientific consensus shows that human activities are responsible for approximately 90% of global warming since the mid-20th century.",
      category: 'environment',
      difficulty: 'medium'
    },
    {
      id: 3,
      question: "Which gas is the most significant contributor to the greenhouse effect?",
      options: [
        "Methane (CH4)",
        "Carbon Dioxide (CO2)",
        "Nitrous Oxide (N2O)",
        "Water Vapor (H2O)"
      ],
      correct: 1,
      explanation: "While water vapor is the most abundant greenhouse gas, CO2 is the most significant because it stays in the atmosphere longer and its concentration is directly influenced by human activities.",
      category: 'environment',
      difficulty: 'hard'
    },
    {
      id: 4,
      question: "How many species go extinct each day due to human activities?",
      options: [
        "1-5 species",
        "10-20 species",
        "50-100 species",
        "200+ species"
      ],
      correct: 3,
      explanation: "Scientists estimate that 150-200 species go extinct every day due to human activities, which is 1000 times the natural rate.",
      category: 'environment',
      difficulty: 'hard'
    },
    {
      id: 5,
      question: "What percentage of the world's forests have been lost since 1990?",
      options: [
        "About 5%",
        "About 10%",
        "About 20%",
        "About 30%"
      ],
      correct: 1,
      explanation: "The world has lost about 10% of its forest area since 1990, equivalent to an area larger than India.",
      category: 'environment',
      difficulty: 'medium'
    },

    // Energy - 5 questions
    {
      id: 6,
      question: "Which renewable energy source is most widely used globally?",
      options: [
        "Solar power",
        "Wind power", 
        "Hydroelectric power",
        "Geothermal power"
      ],
      correct: 2,
      explanation: "Hydroelectric power accounts for about 16% of global electricity generation, making it the most used renewable source.",
      category: 'energy',
      difficulty: 'easy'
    },
    {
      id: 7,
      question: "What is the efficiency range of modern solar panels?",
      options: [
        "5-10%",
        "15-22%",
        "30-40%",
        "50-60%"
      ],
      correct: 1,
      explanation: "Most commercial solar panels have an efficiency of 15-22%, with some high-end panels reaching up to 24%.",
      category: 'energy',
      difficulty: 'medium'
    },
    {
      id: 8,
      question: "Which country generates the most wind energy?",
      options: [
        "United States",
        "China",
        "Germany",
        "India"
      ],
      correct: 1,
      explanation: "China is the world's largest producer of wind energy, generating more than 30% of global wind power capacity.",
      category: 'energy',
      difficulty: 'medium'
    },
    {
      id: 9,
      question: "What is the most energy-efficient type of light bulb?",
      options: [
        "Incandescent",
        "Fluorescent",
        "LED",
        "Halogen"
      ],
      correct: 2,
      explanation: "LED bulbs use up to 80% less energy than incandescent bulbs and last 25 times longer.",
      category: 'energy',
      difficulty: 'easy'
    },
    {
      id: 10,
      question: "What percentage of energy is wasted in traditional power grids?",
      options: [
        "5-10%",
        "15-20%",
        "25-30%",
        "35-40%"
      ],
      correct: 2,
      explanation: "Traditional power grids lose about 25-30% of energy during transmission and distribution, highlighting the need for smart grids.",
      category: 'energy',
      difficulty: 'hard'
    },

    // Water - 5 questions
    {
      id: 11,
      question: "How much of Earth's water is fresh water?",
      options: [
        "About 50%",
        "About 25%",
        "About 10%",
        "Less than 3%"
      ],
      correct: 3,
      explanation: "Only about 2.5% of Earth's water is fresh water, and most of that is frozen in ice caps and glaciers.",
      category: 'water',
      difficulty: 'easy'
    },
    {
      id: 12,
      question: "What percentage of global water usage is for agriculture?",
      options: [
        "About 30%",
        "About 50%",
        "About 70%",
        "About 90%"
      ],
      correct: 2,
      explanation: "Agriculture accounts for approximately 70% of global freshwater withdrawals, making it the largest water-consuming sector.",
      category: 'water',
      difficulty: 'medium'
    },
    {
      id: 13,
      question: "How long can a person survive without water?",
      options: [
        "1-2 days",
        "3-4 days",
        "5-7 days",
        "10-14 days"
      ],
      correct: 1,
      explanation: "The human body can typically survive without water for 3-4 days, depending on environmental conditions and individual health.",
      category: 'water',
      difficulty: 'easy'
    },
    {
      id: 14,
      question: "Which method saves the most water in agriculture?",
      options: [
        "Flood irrigation",
        "Sprinkler systems",
        "Drip irrigation",
        "Manual watering"
      ],
      correct: 2,
      explanation: "Drip irrigation can reduce water usage by 30-50% compared to traditional methods by delivering water directly to plant roots.",
      category: 'water',
      difficulty: 'medium'
    },
    {
      id: 15,
      question: "How much water does it take to produce 1 kg of beef?",
      options: [
        "500 liters",
        "2,000 liters",
        "15,000 liters",
        "50,000 liters"
      ],
      correct: 2,
      explanation: "It takes approximately 15,000 liters of water to produce 1 kg of beef, highlighting the water footprint of meat production.",
      category: 'water',
      difficulty: 'hard'
    },

    // Waste - 5 questions
    {
      id: 16,
      question: "How long does it take for a plastic bottle to decompose?",
      options: [
        "10-20 years",
        "50-100 years",
        "200-500 years",
        "1000+ years"
      ],
      correct: 2,
      explanation: "Plastic bottles can take 450-500 years to decompose in landfills, making proper recycling crucial.",
      category: 'waste',
      difficulty: 'easy'
    },
    {
      id: 17,
      question: "What percentage of plastic waste is recycled globally?",
      options: [
        "About 5%",
        "About 15%",
        "About 30%",
        "About 50%"
      ],
      correct: 0,
      explanation: "Only about 9% of all plastic waste ever produced has been recycled, highlighting the need for better waste management.",
      category: 'waste',
      difficulty: 'hard'
    },
    {
      id: 18,
      question: "Which material has the highest recycling rate?",
      options: [
        "Plastic",
        "Glass",
        "Aluminum",
        "Paper"
      ],
      correct: 2,
      explanation: "Aluminum has the highest recycling rate at about 50%, and it can be recycled indefinitely without losing quality.",
      category: 'waste',
      difficulty: 'medium'
    },
    {
      id: 19,
      question: "What is the average time for food waste to decompose in a landfill?",
      options: [
        "1-2 weeks",
        "1-2 months",
        "6-12 months",
        "2-5 years"
      ],
      correct: 3,
      explanation: "Food waste in landfills can take 2-5 years to decompose due to lack of oxygen, producing methane gas in the process.",
      category: 'waste',
      difficulty: 'medium'
    },
    {
      id: 20,
      question: "Which country produces the most electronic waste per capita?",
      options: [
        "China",
        "United States",
        "Norway",
        "Japan"
      ],
      correct: 2,
      explanation: "Norway produces the most e-waste per capita at about 28kg per person annually, followed by other developed nations.",
      category: 'waste',
      difficulty: 'hard'
    },

    // Biodiversity - 5 questions
    {
      id: 21,
      question: "How many species are estimated to exist on Earth?",
      options: [
        "1-2 million",
        "5-10 million",
        "8-15 million",
        "20-30 million"
      ],
      correct: 2,
      explanation: "Scientists estimate there are 8-15 million species on Earth, but only about 1.5 million have been formally described.",
      category: 'biodiversity',
      difficulty: 'medium'
    },
    {
      id: 22,
      question: "What percentage of medicines come from natural sources?",
      options: [
        "About 25%",
        "About 40%",
        "About 60%",
        "About 80%"
      ],
      correct: 1,
      explanation: "About 40% of modern medicines are derived from natural sources, highlighting the importance of biodiversity conservation.",
      category: 'biodiversity',
      difficulty: 'medium'
    },
    {
      id: 23,
      question: "Which ecosystem has the highest biodiversity?",
      options: [
        "Temperate forests",
        "Tropical rainforests",
        "Grasslands",
        "Coral reefs"
      ],
      correct: 1,
      explanation: "Tropical rainforests contain about 50% of all known species despite covering only 6% of Earth's surface.",
      category: 'biodiversity',
      difficulty: 'easy'
    },
    {
      id: 24,
      question: "How much of the Amazon rainforest has been deforested?",
      options: [
        "About 10%",
        "About 17%",
        "About 25%",
        "About 35%"
      ],
      correct: 1,
      explanation: "Approximately 17% of the Amazon rainforest has been deforested, with serious implications for global climate and biodiversity.",
      category: 'biodiversity',
      difficulty: 'hard'
    },
    {
      id: 25,
      question: "What is the main cause of bee population decline?",
      options: [
        "Climate change",
        "Pesticide use",
        "Habitat loss",
        "All of the above"
      ],
      correct: 3,
      explanation: "Bee population decline is caused by multiple factors including pesticides, habitat loss, climate change, and diseases.",
      category: 'biodiversity',
      difficulty: 'medium'
    },

    // Coding - 5 questions
    {
      id: 26,
      question: "What is the most energy-efficient programming language?",
      options: [
        "Python",
        "JavaScript",
        "C",
        "Java"
      ],
      correct: 2,
      explanation: "C is generally the most energy-efficient programming language due to its low-level nature and direct hardware interaction.",
      category: 'coding',
      difficulty: 'medium'
    },
    {
      id: 27,
      question: "What percentage of global electricity is used by data centers?",
      options: [
        "About 1%",
        "About 3%",
        "About 7%",
        "About 15%"
      ],
      correct: 1,
      explanation: "Data centers consume about 3% of global electricity, and this is expected to increase with growing digitalization.",
      category: 'coding',
      difficulty: 'hard'
    },
    {
      id: 28,
      question: "Which algorithm is most efficient for sorting large datasets?",
      options: [
        "Bubble Sort",
        "Quick Sort",
        "Merge Sort",
        "Insertion Sort"
      ],
      correct: 2,
      explanation: "Merge Sort has O(n log n) time complexity and is stable, making it efficient for large datasets and reducing computational waste.",
      category: 'coding',
      difficulty: 'hard'
    },
    {
      id: 29,
      question: "What is the carbon footprint of a single Google search?",
      options: [
        "0.1g CO2",
        "0.2g CO2",
        "0.5g CO2",
        "1g CO2"
      ],
      correct: 1,
      explanation: "A single Google search produces about 0.2g of CO2, equivalent to driving 1 meter in a car.",
      category: 'coding',
      difficulty: 'easy'
    },
    {
      id: 30,
      question: "What is the primary environmental benefit of using serverless computing?",
      options: [
        "Reduced code complexity",
        "Automatic scaling reduces idle server time",
        "Lower development costs",
        "Better security"
      ],
      correct: 1,
      explanation: "Serverless computing automatically scales based on demand, reducing idle server time and energy consumption.",
      category: 'coding',
      difficulty: 'medium'
    }
  ];

    // Filter questions by category
    const categoryQuestions = allQuestions.filter(q => q.category === category);
    
    // If no questions for this category, return some general questions
    if (categoryQuestions.length === 0) {
      return allQuestions.slice(0, 5); // Return first 5 questions as fallback
    }
    
    // Return exactly 5 questions for each category
    return categoryQuestions.slice(0, 5);
  };

  // Get current questions from quiz or fallback
  const questions = quiz?.questions || getFallbackQuestions(category);

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };

  const handleNext = async () => {
    if (selectedAnswer === null) return;

    const newAnswers = [...answers, selectedAnswer];
    setAnswers(newAnswers);
    setShowResult(true);

    setTimeout(async () => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setShowResult(false);
      } else {
        // Calculate final score
        const finalAnswers = [...newAnswers];
        const score = finalAnswers.reduce((total, answer, index) => {
          return total + (answer === questions[index].correct ? 1 : 0);
        }, 0);
        
        // Submit quiz to backend if available
        if (quiz && !quiz._id.includes('fallback') && !quiz._id.includes('-quiz')) {
          try {
            await submitQuiz(quiz._id, finalAnswers);
            console.log('Quiz submitted to backend successfully');
          } catch (error) {
            console.log('Backend not available, completing quiz locally:', error.message);
          }
        } else {
          console.log('Using fallback quiz, completing locally');
        }
        
        // Complete quiz with Firebase integration
        await completeQuiz(score, questions.length, category);
        
        // Save quiz result to local storage as backup
        const percentage = Math.round((score / questions.length) * 100);
        const points = score * 20 + (percentage >= 90 ? 50 : percentage >= 70 ? 25 : 0);
        saveQuizResult({
          id: `${category}-${Date.now()}`,
          title: quiz?.title || getCategoryTitle(category),
          description: quiz?.description || getCategoryDescription(category),
          category,
          score,
          maxScore: questions.length,
          percentage,
          points,
          completedAt: new Date().toISOString()
        });
        
        setQuizComplete(true);
      }
    }, 2000);
  };

  const calculateScore = (finalAnswers = answers) => {
    return finalAnswers.reduce((score, answer, index) => {
      return score + (answer === questions[index].correct ? 1 : 0);
    }, 0);
  };

  const getScoreMessage = (score: number) => {
    const percentage = (score / questions.length) * 100;
    if (percentage >= 90) return "Excellent! You're an eco expert! 🌟";
    if (percentage >= 70) return "Great job! Keep learning! 🌱";
    if (percentage >= 50) return "Good effort! Room for improvement! 📚";
    return "Keep studying! You'll get there! 💪";
  };

  if (quizComplete) {
    const score = calculateScore();
    const percentage = Math.round((score / questions.length) * 100);
    
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">Quiz Complete! 🎉</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-6">
              <div className="text-6xl font-bold text-green-600">{percentage}%</div>
              <div>
                <p className="text-xl font-semibold">You scored {score} out of {questions.length}</p>
                <p className="text-gray-600 mt-2">{getScoreMessage(score)}</p>
              </div>
              
              <div className="space-y-4">
                <Badge className="text-lg px-4 py-2">+{score * 20} Points Earned!</Badge>
                
                <div className="grid grid-cols-2 gap-4">
                  <Button onClick={() => navigate('/dashboard')} className="w-full">
                    Back to Dashboard
                  </Button>
                  <Button onClick={() => window.location.reload()} variant="outline" className="w-full">
                    Retake Quiz
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-500 mx-auto"></div>
            <p className="text-gray-600 mt-2">Loading quiz...</p>
          </div>
        </div>
      </div>
    );
  }

  // Show error state only if we don't have a quiz loaded
  if (error && !quiz) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-red-600">Error Loading Quiz</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <p className="text-gray-600">{error}</p>
              <Button onClick={() => window.location.reload()}>
                Try Again
              </Button>
              <Button onClick={() => navigate('/dashboard')} variant="outline">
                Back to Dashboard
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Show no quiz available
  if (!quiz) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader className="text-center">
              <CardTitle>No Quiz Available</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <p className="text-gray-600">There are no quizzes available at the moment.</p>
              <Button onClick={() => navigate('/dashboard')}>
                Back to Dashboard
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center mb-6">
          <Button onClick={() => navigate('/dashboard')} variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div className="ml-4 flex-1">
            <h1 className="text-xl font-bold">{quiz.title}</h1>
            <p className="text-sm text-gray-600 mt-1">{quiz.description}</p>
            <div className="flex items-center space-x-4 mt-2">
              <p className="text-sm text-gray-600">Question {currentQuestion + 1} of {questions.length}</p>
              <Badge variant="secondary" className="text-xs">
                {currentQ.category.charAt(0).toUpperCase() + currentQ.category.slice(1)}
              </Badge>
              <Badge 
                variant={currentQ.difficulty === 'easy' ? 'default' : currentQ.difficulty === 'medium' ? 'secondary' : 'destructive'}
                className={`text-xs ${
                  currentQ.difficulty === 'easy' ? 'bg-green-100 text-green-800' :
                  currentQ.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}
              >
                {currentQ.difficulty === 'easy' ? '🟢 Easy' :
                 currentQ.difficulty === 'medium' ? '🟡 Medium' :
                 '🔴 Hard'}
              </Badge>
              <Badge variant="outline" className="text-xs">
                {quiz.totalPoints} points
              </Badge>
            </div>
          </div>
        </div>

        {/* Progress */}
        <div className="mb-6">
          <Progress value={progress} className="h-2" />
        </div>

        {/* Question Card */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">{currentQ.question}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {currentQ.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  disabled={showResult}
                  className={`w-full p-4 text-left border rounded-lg transition-colors ${
                    selectedAnswer === index
                      ? showResult
                        ? index === currentQ.correct
                          ? 'bg-green-100 border-green-500 text-green-800'
                          : 'bg-red-100 border-red-500 text-red-800'
                        : 'bg-blue-100 border-blue-500'
                      : showResult && index === currentQ.correct
                      ? 'bg-green-100 border-green-500 text-green-800'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{option}</span>
                    {showResult && (
                      <div>
                        {index === currentQ.correct ? (
                          <CheckCircle className="h-5 w-5 text-green-600" />
                        ) : selectedAnswer === index ? (
                          <XCircle className="h-5 w-5 text-red-600" />
                        ) : null}
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>

            {showResult && (
              <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>Explanation:</strong> {currentQ.explanation}
                </p>
              </div>
            )}

            <div className="mt-6">
              <Button 
                onClick={handleNext}
                disabled={selectedAnswer === null || showResult}
                className="w-full"
              >
                {currentQuestion === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Quiz;