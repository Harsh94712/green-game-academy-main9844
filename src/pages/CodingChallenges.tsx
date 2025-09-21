import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '@/contexts/GameContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, Code, Leaf, Zap, Droplets, Recycle } from 'lucide-react';

interface CodingChallenge {
  id: string;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  points: number;
  category: 'carbon' | 'energy' | 'water' | 'waste' | 'algorithm';
  problem: string;
  hints: string[];
  solution?: string;
  completed: boolean;
}

const CodingChallenges = () => {
  const navigate = useNavigate();
  const { awardPointsToUser } = useGame();
  const [selectedChallenge, setSelectedChallenge] = useState<CodingChallenge | null>(null);
  const [userCode, setUserCode] = useState('');
  const [showSolution, setShowSolution] = useState(false);

  const challenges: CodingChallenge[] = [
    {
      id: 'carbon-calculator',
      title: 'Carbon Footprint Calculator',
      description: 'Build a function to calculate personal carbon emissions',
      difficulty: 'medium',
      points: 100,
      category: 'carbon',
      problem: `Create a function that calculates daily carbon footprint based on:
- Transportation (car: 0.2kg CO2/km, bus: 0.05kg CO2/km, bike: 0kg CO2/km)
- Energy usage (electricity: 0.5kg CO2/kWh)
- Food consumption (meat: 3kg CO2/meal, vegetarian: 1kg CO2/meal)

Function signature: calculateCarbonFootprint(transport, energy, meals)`,
      hints: [
        'Use object destructuring for cleaner code',
        'Consider using constants for emission factors',
        'Return the total in kg CO2'
      ],
      solution: `function calculateCarbonFootprint({ transport, energy, meals }) {
  const EMISSION_FACTORS = {
    car: 0.2,
    bus: 0.05,
    bike: 0,
    electricity: 0.5,
    meat: 3,
    vegetarian: 1
  };
  
  const transportEmissions = transport.distance * EMISSION_FACTORS[transport.type];
  const energyEmissions = energy.kwh * EMISSION_FACTORS.electricity;
  const foodEmissions = meals.meat * EMISSION_FACTORS.meat + meals.vegetarian * EMISSION_FACTORS.vegetarian;
  
  return transportEmissions + energyEmissions + foodEmissions;
}`,
      completed: false
    },
    {
      id: 'energy-optimizer',
      title: 'Smart Energy Optimizer',
      description: 'Optimize energy usage scheduling for minimal cost and environmental impact',
      difficulty: 'hard',
      points: 120,
      category: 'energy',
      problem: `Create an algorithm that schedules appliances to minimize energy cost and carbon footprint:
- Each appliance has: power (kW), duration (hours), flexibility (can be delayed)
- Energy prices vary by hour: peak (expensive), off-peak (cheap), renewable (clean)
- Goal: Minimize cost while maximizing renewable energy usage

Function signature: optimizeEnergySchedule(appliances, energyPrices, renewableHours)`,
      hints: [
        'Prioritize renewable energy hours',
        'Schedule flexible appliances during off-peak times',
        'Consider both cost and environmental impact'
      ],
      solution: `function optimizeEnergySchedule(appliances, energyPrices, renewableHours) {
  const schedule = [];
  
  // Sort appliances by flexibility (inflexible first)
  const sortedAppliances = appliances.sort((a, b) => a.flexibility - b.flexibility);
  
  for (const appliance of sortedAppliances) {
    let bestHour = 0;
    let bestScore = Infinity;
    
    for (let hour = 0; hour <= 24 - appliance.duration; hour++) {
      if (!appliance.flexible && hour !== appliance.preferredHour) continue;
      
      let cost = 0;
      let renewableUsage = 0;
      
      for (let i = 0; i < appliance.duration; i++) {
        const currentHour = hour + i;
        cost += appliance.power * energyPrices[currentHour];
        if (renewableHours.includes(currentHour)) {
          renewableUsage += appliance.power;
        }
      }
      
      // Score: lower is better (cost - renewable benefit)
      const score = cost - (renewableUsage * 0.1);
      
      if (score < bestScore) {
        bestScore = score;
        bestHour = hour;
      }
    }
    
    schedule.push({
      appliance: appliance.name,
      startHour: bestHour,
      endHour: bestHour + appliance.duration,
      cost: bestScore,
      renewableUsage: renewableHours.filter(h => h >= bestHour && h < bestHour + appliance.duration).length
    });
  }
  
  return schedule;
}`,
      completed: false
    },
    {
      id: 'water-tracker',
      title: 'Water Usage Tracker',
      description: 'Track and analyze household water consumption patterns',
      difficulty: 'easy',
      points: 80,
      category: 'water',
      problem: `Create a water usage tracking system that:
- Records daily water usage by category (shower, dishes, laundry, etc.)
- Calculates weekly/monthly totals
- Identifies usage patterns and suggests improvements
- Compares against recommended limits

Function signature: analyzeWaterUsage(dailyUsage, recommendations)`,
      hints: [
        'Use array methods like reduce() for calculations',
        'Compare actual vs recommended usage',
        'Identify the highest consumption categories'
      ],
      solution: `function analyzeWaterUsage(dailyUsage, recommendations) {
  const totalUsage = dailyUsage.reduce((sum, day) => {
    return sum + Object.values(day).reduce((daySum, usage) => daySum + usage, 0);
  }, 0);
  
  const averageDaily = totalUsage / dailyUsage.length;
  const weeklyUsage = averageDaily * 7;
  const monthlyUsage = averageDaily * 30;
  
  // Calculate category totals
  const categoryTotals = {};
  dailyUsage.forEach(day => {
    Object.entries(day).forEach(([category, usage]) => {
      categoryTotals[category] = (categoryTotals[category] || 0) + usage;
    });
  });
  
  // Find highest usage category
  const highestCategory = Object.entries(categoryTotals)
    .sort(([,a], [,b]) => b - a)[0];
  
  // Generate suggestions
  const suggestions = [];
  Object.entries(categoryTotals).forEach(([category, usage]) => {
    const avgCategoryUsage = usage / dailyUsage.length;
    const recommended = recommendations[category];
    if (avgCategoryUsage > recommended) {
      const excess = avgCategoryUsage - recommended;
      suggestions.push({
        category,
        message: \`Reduce \${category} usage by \${excess.toFixed(1)}L per day\`,
        potential_savings: excess * 30
      });
    }
  });
  
  return {
    totalUsage,
    averageDaily,
    weeklyUsage,
    monthlyUsage,
    highestCategory: highestCategory[0],
    suggestions,
    efficiency_score: Math.min(100, (recommendations.total / averageDaily) * 100)
  };
}`,
      completed: false
    },
    {
      id: 'waste-sorter',
      title: 'Smart Waste Sorting Algorithm',
      description: 'Create an AI-powered waste classification system',
      difficulty: 'medium',
      points: 90,
      category: 'waste',
      problem: `Build a waste classification system that:
- Categorizes items into: recyclable, compostable, hazardous, landfill
- Provides disposal instructions
- Tracks recycling rates
- Suggests waste reduction strategies

Function signature: classifyWaste(items, materials_database)`,
      hints: [
        'Use a materials database for classification',
        'Handle edge cases for mixed materials',
        'Calculate recycling percentage'
      ],
      solution: `function classifyWaste(items, materialsDatabase) {
  const classification = {
    recyclable: [],
    compostable: [],
    hazardous: [],
    landfill: []
  };
  
  const instructions = [];
  
  items.forEach(item => {
    const material = materialsDatabase[item.type];
    if (!material) {
      classification.landfill.push(item);
      instructions.push(\`\${item.name}: Unknown material - dispose in general waste\`);
      return;
    }
    
    // Check for contamination
    if (item.contaminated && material.category === 'recyclable') {
      classification.landfill.push(item);
      instructions.push(\`\${item.name}: Too contaminated for recycling - clean before disposal\`);
      return;
    }
    
    classification[material.category].push(item);
    instructions.push(\`\${item.name}: \${material.instructions}\`);
  });
  
  const totalItems = items.length;
  const recyclableCount = classification.recyclable.length + classification.compostable.length;
  const recyclingRate = (recyclableCount / totalItems) * 100;
  
  const suggestions = [];
  if (recyclingRate < 50) {
    suggestions.push('Consider buying products with less packaging');
    suggestions.push('Look for reusable alternatives to single-use items');
  }
  
  if (classification.hazardous.length > 0) {
    suggestions.push('Take hazardous waste to designated collection points');
  }
  
  return {
    classification,
    instructions,
    recyclingRate: recyclingRate.toFixed(1),
    suggestions,
    environmental_impact: {
      co2_saved: recyclableCount * 0.5, // kg CO2 per recycled item
      landfill_diverted: recyclableCount
    }
  };
}`,
      completed: false
    },
    {
      id: 'green-algorithm',
      title: 'Energy-Efficient Sorting',
      description: 'Optimize sorting algorithms for minimal energy consumption',
      difficulty: 'hard',
      points: 110,
      category: 'algorithm',
      problem: `Create an energy-efficient sorting algorithm that:
- Minimizes CPU cycles and memory access
- Adapts to data patterns for optimal performance
- Tracks energy consumption metrics
- Compares efficiency with standard algorithms

Function signature: energyEfficientSort(array, energyTracker)`,
      hints: [
        'Consider hybrid approaches for different data sizes',
        'Minimize memory allocations',
        'Use adaptive algorithms based on data characteristics'
      ],
      solution: `function energyEfficientSort(array, energyTracker) {
  energyTracker.start();
  
  // Adaptive algorithm selection based on array characteristics
  const n = array.length;
  
  if (n <= 10) {
    // Insertion sort for small arrays (minimal overhead)
    return insertionSort(array, energyTracker);
  }
  
  // Check if array is nearly sorted
  const inversions = countInversions(array);
  if (inversions < n * 0.1) {
    return adaptiveInsertionSort(array, energyTracker);
  }
  
  // Use hybrid merge sort for larger arrays
  return hybridMergeSort(array, energyTracker);
}

function insertionSort(arr, tracker) {
  const result = [...arr];
  for (let i = 1; i < result.length; i++) {
    tracker.recordOperation('comparison');
    let key = result[i];
    let j = i - 1;
    
    while (j >= 0 && result[j] > key) {
      tracker.recordOperation('comparison');
      tracker.recordOperation('swap');
      result[j + 1] = result[j];
      j--;
    }
    result[j + 1] = key;
  }
  return result;
}

function hybridMergeSort(arr, tracker, threshold = 10) {
  if (arr.length <= threshold) {
    return insertionSort(arr, tracker);
  }
  
  const mid = Math.floor(arr.length / 2);
  const left = hybridMergeSort(arr.slice(0, mid), tracker, threshold);
  const right = hybridMergeSort(arr.slice(mid), tracker, threshold);
  
  return merge(left, right, tracker);
}

function merge(left, right, tracker) {
  const result = [];
  let i = 0, j = 0;
  
  while (i < left.length && j < right.length) {
    tracker.recordOperation('comparison');
    if (left[i] <= right[j]) {
      result.push(left[i++]);
    } else {
      result.push(right[j++]);
    }
  }
  
  return result.concat(left.slice(i)).concat(right.slice(j));
}`,
      completed: false
    }
  ];

  const handleStartChallenge = (challenge: CodingChallenge) => {
    setSelectedChallenge(challenge);
    setUserCode('// Write your solution here\n\n');
    setShowSolution(false);
  };

  const handleSubmitSolution = () => {
    if (selectedChallenge && userCode.trim()) {
      awardPointsToUser(selectedChallenge.points, `Completed coding challenge: ${selectedChallenge.title}! 🎯`);
      setSelectedChallenge(null);
      setUserCode('');
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'carbon': return <Leaf className="h-5 w-5" />;
      case 'energy': return <Zap className="h-5 w-5" />;
      case 'water': return <Droplets className="h-5 w-5" />;
      case 'waste': return <Recycle className="h-5 w-5" />;
      case 'algorithm': return <Code className="h-5 w-5" />;
      default: return <Code className="h-5 w-5" />;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (selectedChallenge) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center mb-6">
            <Button onClick={() => setSelectedChallenge(null)} variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Challenges
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Problem Description */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center">
                    {getCategoryIcon(selectedChallenge.category)}
                    <span className="ml-2">{selectedChallenge.title}</span>
                  </CardTitle>
                  <div className="flex items-center space-x-2">
                    <Badge className={getDifficultyColor(selectedChallenge.difficulty)}>
                      {selectedChallenge.difficulty}
                    </Badge>
                    <Badge variant="outline">+{selectedChallenge.points} pts</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-600">{selectedChallenge.description}</p>
                
                <div>
                  <h4 className="font-semibold mb-2">Problem:</h4>
                  <pre className="bg-gray-100 p-3 rounded text-sm whitespace-pre-wrap">
                    {selectedChallenge.problem}
                  </pre>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Hints:</h4>
                  <ul className="list-disc list-inside space-y-1">
                    {selectedChallenge.hints.map((hint, index) => (
                      <li key={index} className="text-sm text-gray-600">{hint}</li>
                    ))}
                  </ul>
                </div>

                {showSolution && selectedChallenge.solution && (
                  <div>
                    <h4 className="font-semibold mb-2">Solution:</h4>
                    <pre className="bg-green-50 p-3 rounded text-sm overflow-x-auto">
                      {selectedChallenge.solution}
                    </pre>
                  </div>
                )}

                <div className="flex space-x-2">
                  <Button onClick={() => setShowSolution(!showSolution)} variant="outline">
                    {showSolution ? 'Hide' : 'Show'} Solution
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Code Editor */}
            <Card>
              <CardHeader>
                <CardTitle>Your Solution</CardTitle>
              </CardHeader>
              <CardContent>
                <textarea
                  value={userCode}
                  onChange={(e) => setUserCode(e.target.value)}
                  className="w-full h-96 p-3 border rounded font-mono text-sm"
                  placeholder="Write your solution here..."
                />
                <div className="mt-4 flex space-x-2">
                  <Button onClick={handleSubmitSolution} disabled={!userCode.trim()}>
                    Submit Solution
                  </Button>
                  <Button onClick={() => setUserCode('')} variant="outline">
                    Clear
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center mb-6">
          <Button onClick={() => navigate('/dashboard')} variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <div className="ml-4">
            <h1 className="text-2xl font-bold">Eco-Coding Challenges</h1>
            <p className="text-gray-600">Solve environmental problems through code</p>
          </div>
        </div>

        <Tabs defaultValue="all" className="space-y-6">
          <TabsList>
            <TabsTrigger value="all">All Challenges</TabsTrigger>
            <TabsTrigger value="carbon">Carbon</TabsTrigger>
            <TabsTrigger value="energy">Energy</TabsTrigger>
            <TabsTrigger value="water">Water</TabsTrigger>
            <TabsTrigger value="waste">Waste</TabsTrigger>
            <TabsTrigger value="algorithm">Algorithms</TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {challenges.map((challenge) => (
                <Card key={challenge.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center text-lg">
                        {getCategoryIcon(challenge.category)}
                        <span className="ml-2">{challenge.title}</span>
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">{challenge.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Badge className={getDifficultyColor(challenge.difficulty)}>
                          {challenge.difficulty}
                        </Badge>
                        <Badge variant="outline">+{challenge.points} pts</Badge>
                      </div>
                      <Button onClick={() => handleStartChallenge(challenge)} size="sm">
                        Start Challenge
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {['carbon', 'energy', 'water', 'waste', 'algorithm'].map((category) => (
            <TabsContent key={category} value={category}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {challenges
                  .filter((challenge) => challenge.category === category)
                  .map((challenge) => (
                    <Card key={challenge.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <CardTitle className="flex items-center text-lg">
                          {getCategoryIcon(challenge.category)}
                          <span className="ml-2">{challenge.title}</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-600 mb-4">{challenge.description}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Badge className={getDifficultyColor(challenge.difficulty)}>
                              {challenge.difficulty}
                            </Badge>
                            <Badge variant="outline">+{challenge.points} pts</Badge>
                          </div>
                          <Button onClick={() => handleStartChallenge(challenge)} size="sm">
                            Start Challenge
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
};

export default CodingChallenges;