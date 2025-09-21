import Challenge from '../models/Challenge.js';
import Quiz from '../models/Quiz.js';
import Badge from '../models/Badge.js';

// Seed challenges
export const seedChallenges = async () => {
  try {
    const challenges = [
      // Energy challenges
      {
        id: 'lights-off',
        title: 'Turn off lights when leaving room',
        description: 'Save energy by switching off lights in empty rooms',
        points: 10,
        category: 'energy',
        difficulty: 'easy'
      },
      {
        id: 'take-stairs',
        title: 'Take stairs instead of elevator',
        description: 'Get exercise while saving energy',
        points: 5,
        category: 'energy',
        difficulty: 'easy'
      },
      {
        id: 'unplug-devices',
        title: 'Unplug unused electronic devices',
        description: 'Reduce phantom energy consumption',
        points: 15,
        category: 'energy',
        difficulty: 'medium'
      },
      
      // Water challenges
      {
        id: 'short-shower',
        title: 'Take a 5-minute shower',
        description: 'Conserve water with shorter showers',
        points: 20,
        category: 'water',
        difficulty: 'easy'
      },
      {
        id: 'fix-leaks',
        title: 'Fix any water leaks',
        description: 'Prevent water waste from leaks',
        points: 30,
        category: 'water',
        difficulty: 'medium'
      },
      {
        id: 'rainwater-collection',
        title: 'Set up rainwater collection',
        description: 'Collect rainwater for plants',
        points: 50,
        category: 'water',
        difficulty: 'hard'
      },
      
      // Waste challenges
      {
        id: 'reusable-bottle',
        title: 'Use reusable water bottle',
        description: 'Avoid single-use plastic bottles today',
        points: 15,
        category: 'waste',
        difficulty: 'easy'
      },
      {
        id: 'compost-food',
        title: 'Compost food waste',
        description: 'Turn food scraps into nutrient-rich soil',
        points: 25,
        category: 'waste',
        difficulty: 'medium'
      },
      {
        id: 'zero-waste-day',
        title: 'Have a zero-waste day',
        description: 'Avoid generating any waste for a day',
        points: 100,
        category: 'waste',
        difficulty: 'hard'
      },
      
      // Transport challenges
      {
        id: 'walk-bike',
        title: 'Walk or bike for short trips',
        description: 'Choose eco-friendly transportation',
        points: 25,
        category: 'transport',
        difficulty: 'easy'
      },
      {
        id: 'carpool',
        title: 'Carpool or use public transport',
        description: 'Reduce individual carbon footprint',
        points: 20,
        category: 'transport',
        difficulty: 'medium'
      },
      {
        id: 'electric-vehicle',
        title: 'Use electric vehicle or hybrid',
        description: 'Choose low-emission transportation',
        points: 40,
        category: 'transport',
        difficulty: 'hard'
      },
      
      // Easy Coding challenges
      {
        id: 'write-hello-world',
        title: 'Write a "Hello, Green World!" program',
        description: 'Create your first eco-themed program in any language',
        points: 30,
        category: 'coding',
        difficulty: 'easy'
      },
      {
        id: 'calculate-carbon',
        title: 'Code a simple carbon calculator',
        description: 'Write a function to calculate daily carbon footprint',
        points: 40,
        category: 'coding',
        difficulty: 'easy'
      },
      {
        id: 'energy-saver-loop',
        title: 'Optimize a for loop',
        description: 'Rewrite an inefficient loop to use less CPU cycles',
        points: 35,
        category: 'coding',
        difficulty: 'easy'
      },
      {
        id: 'green-variable-names',
        title: 'Use eco-friendly variable names',
        description: 'Write code using environment-themed variable names',
        points: 25,
        category: 'coding',
        difficulty: 'easy'
      },
      {
        id: 'comment-your-code',
        title: 'Add green comments to your code',
        description: 'Document your code with environmental awareness comments',
        points: 20,
        category: 'coding',
        difficulty: 'easy'
      },
      // Advanced Coding challenges
      {
        id: 'carbon-calculator',
        title: 'Build a Carbon Footprint Calculator',
        description: 'Create an app that calculates and tracks personal carbon emissions',
        points: 100,
        category: 'coding',
        difficulty: 'medium'
      },
      {
        id: 'energy-monitor',
        title: 'Develop an Energy Monitoring System',
        description: 'Build a system to track and optimize energy consumption',
        points: 120,
        category: 'coding',
        difficulty: 'hard'
      },
      {
        id: 'eco-route-planner',
        title: 'Create an Eco-Friendly Route Planner',
        description: 'Design an app that suggests the most environmentally friendly travel routes',
        points: 90,
        category: 'coding',
        difficulty: 'medium'
      },
      {
        id: 'waste-tracker',
        title: 'Build a Waste Reduction Tracker',
        description: 'Develop an application to monitor and reduce household waste',
        points: 80,
        category: 'coding',
        difficulty: 'easy'
      },
      {
        id: 'green-algorithm',
        title: 'Optimize Algorithm for Energy Efficiency',
        description: 'Refactor existing algorithms to reduce computational complexity and energy usage',
        points: 110,
        category: 'coding',
        difficulty: 'hard'
      }
    ];
    
    // Clear existing challenges
    await Challenge.deleteMany({});
    
    // Insert new challenges
    await Challenge.insertMany(challenges);
    
    console.log('✅ Challenges seeded successfully');
  } catch (error) {
    console.error('❌ Error seeding challenges:', error);
  }
};

// Seed quizzes
export const seedQuizzes = async () => {
  try {
    const quizzes = [
      {
        title: 'Climate Change & Environment',
        description: 'Test your knowledge about climate change and environmental issues',
        category: 'environment',
        totalPoints: 100,
        timeLimit: 25,
        questions: [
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
          }
        ]
      },
      {
        title: 'Energy & Resources',
        description: 'Learn about renewable energy and resource conservation',
        category: 'energy',
        totalPoints: 100,
        timeLimit: 25,
        questions: [
          {
            id: 1,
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
            id: 2,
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
            id: 3,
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
            id: 4,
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
            id: 5,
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
          }
        ]
      },
      {
        title: 'Eco-Coding & Technology',
        description: 'Sustainable programming and green technology',
        category: 'coding',
        totalPoints: 100,
        timeLimit: 25,
        questions: [
          {
            id: 1,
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
            id: 2,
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
            id: 3,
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
            id: 4,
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
          },
          {
            id: 5,
            question: "Which database operation is most energy-efficient for large datasets?",
            options: [
              "Sequential scan",
              "Index-based lookup",
              "Full table join",
              "Nested loop join"
            ],
            correct: 1,
            explanation: "Index-based lookups are much more efficient than full table scans, reducing CPU usage and energy consumption.",
            category: 'coding',
            difficulty: 'medium'
          }
        ]
      },
      {
        title: 'Water Conservation',
        description: 'Water usage and conservation strategies',
        category: 'water',
        totalPoints: 100,
        timeLimit: 20,
        questions: [
          {
            id: 1,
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
            id: 2,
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
            id: 3,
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
            id: 4,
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
            id: 5,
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
          }
        ]
      },
      {
        title: 'Waste & Recycling',
        description: 'Understanding waste management and recycling',
        category: 'waste',
        totalPoints: 100,
        timeLimit: 20,
        questions: [
          {
            id: 1,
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
            id: 2,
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
            id: 3,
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
            id: 4,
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
            id: 5,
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
          }
        ]
      },
      {
        title: 'Biodiversity & Ecosystems',
        description: 'Wildlife conservation and ecosystem protection',
        category: 'biodiversity',
        totalPoints: 100,
        timeLimit: 20,
        questions: [
          {
            id: 1,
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
            id: 2,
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
            id: 3,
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
            id: 4,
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
            id: 5,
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
          }
        ]
      }
    ];
    
    // Clear existing quizzes
    await Quiz.deleteMany({});
    
    // Insert new quizzes
    await Quiz.insertMany(quizzes);
    
    console.log('✅ Quizzes seeded successfully');
  } catch (error) {
    console.error('❌ Error seeding quizzes:', error);
  }
};

// Seed badges
export const seedBadges = async () => {
  try {
    const badges = [
      {
        id: 'first-quiz',
        name: 'Quiz Starter',
        description: 'Complete your first quiz',
        icon: '🎯',
        points: 50,
        category: 'quiz',
        requirements: { action: 'quiz-complete', count: 1 }
      },
      {
        id: 'eco-warrior',
        name: 'Eco Warrior',
        description: 'Complete 10 daily challenges',
        icon: '🌱',
        points: 100,
        category: 'challenge',
        requirements: { action: 'challenge-complete', count: 10 }
      },
      {
        id: 'quiz-master',
        name: 'Quiz Master',
        description: 'Score 90%+ on 5 quizzes',
        icon: '🧠',
        points: 200,
        category: 'quiz',
        requirements: { action: 'quiz-complete', percentage: 90, count: 5 }
      },
      {
        id: 'streak-champion',
        name: 'Streak Champion',
        description: 'Maintain 30-day activity streak',
        icon: '🔥',
        points: 300,
        category: 'streak',
        requirements: { action: 'streak', count: 30 }
      },
      {
        id: 'level-master',
        name: 'Level Master',
        description: 'Reach level 10',
        icon: '⭐',
        points: 500,
        category: 'level',
        requirements: { action: 'level-up', count: 10 }
      },
      {
        id: 'eco-coder',
        name: 'Eco Coder',
        description: 'Complete 5 coding challenges',
        icon: '💻',
        points: 150,
        category: 'challenge',
        requirements: { action: 'challenge-complete', category: 'coding', count: 5 }
      }
    ];
    
    // Clear existing badges
    await Badge.deleteMany({});
    
    // Insert new badges
    await Badge.insertMany(badges);
    
    console.log('✅ Badges seeded successfully');
  } catch (error) {
    console.error('❌ Error seeding badges:', error);
  }
};

// Seed all data
export const seedAllData = async () => {
  try {
    console.log('🌱 Starting data seeding...');
    
    await seedChallenges();
    await seedQuizzes();
    await seedBadges();
    
    console.log('✅ All data seeded successfully!');
  } catch (error) {
    console.error('❌ Error seeding data:', error);
  }
};

