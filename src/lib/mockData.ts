import { LearningPath, LearningPathModule, Question } from '@/types';

const reactQuestions: Question[] = [
  {
    id: 'q1',
    question: 'What is JSX in React?',
    options: [
      'A JavaScript extension syntax',
      'A CSS framework',
      'A database query language',
      'A testing library'
    ],
    correctAnswer: 0,
    explanation: 'JSX is a syntax extension to JavaScript that allows you to write HTML-like code in your JavaScript files.'
  },
  {
    id: 'q2',
    question: 'What hook is used to manage state in functional components?',
    options: ['useEffect', 'useState', 'useContext', 'useReducer'],
    correctAnswer: 1,
    explanation: 'useState is the primary hook for adding state to functional components in React.'
  }
];

const pythonQuestions: Question[] = [
  {
    id: 'q3',
    question: 'Which keyword is used to define a function in Python?',
    options: ['function', 'def', 'func', 'define'],
    correctAnswer: 1,
    explanation: 'The "def" keyword is used to define a function in Python.'
  },
  {
    id: 'q4',
    question: 'What is the output of: print(type([]))?',
    options: ['<class "array">', '<class "list">', '<class "dict">', '<class "tuple">'],
    correctAnswer: 1,
    explanation: '[] creates an empty list in Python, so type([]) returns <class "list">.'
  }
];

const mlQuestions: Question[] = [
  {
    id: 'q5',
    question: 'What is supervised learning?',
    options: [
      'Learning with labeled data',
      'Learning without any data',
      'Learning from unlabeled data',
      'Learning from rewards'
    ],
    correctAnswer: 0,
    explanation: 'Supervised learning uses labeled training data to learn the relationship between inputs and outputs.'
  }
];

export const mockLearningPaths: Record<string, LearningPath> = {
  react: {
    id: 'react-basics',
    topic: 'React.js Fundamentals',
    description: 'Master the fundamentals of React.js including components, hooks, and state management',
    createdAt: new Date().toISOString(),
    progress: 0,
    modules: [
      {
        id: 'module-1',
        title: 'Introduction to React',
        description: 'Learn what React is and why it\'s popular',
        duration: '30 mins',
        completed: false,
        summary: `React is a JavaScript library for building user interfaces, particularly single-page applications. 
        
Key concepts:
• Component-based architecture - Build encapsulated components that manage their own state
• Virtual DOM - React creates an in-memory data structure cache, computes the differences, and updates the browser's displayed DOM efficiently
• Declarative - Design simple views for each state in your application, and React will efficiently update and render components when data changes
• Learn Once, Write Anywhere - You can develop new features without rewriting existing code`,
        questions: reactQuestions
      },
      {
        id: 'module-2',
        title: 'Components & Props',
        description: 'Understanding functional and class components',
        duration: '45 mins',
        completed: false,
        summary: `Components are the building blocks of React applications. They let you split the UI into independent, reusable pieces.

Types of Components:
• Functional Components - Simple JavaScript functions that return JSX
• Class Components - ES6 classes that extend React.Component

Props (Properties):
• Props are arguments passed into React components
• Props are passed to components via HTML attributes
• Props are read-only and cannot be modified by the component receiving them
• Use props to pass data from parent to child components`,
        questions: reactQuestions
      },
      {
        id: 'module-3',
        title: 'State & Hooks',
        description: 'Managing component state with hooks',
        duration: '60 mins',
        completed: false,
        summary: `State allows React components to create and manage their own data. Hooks let you use state and other React features in functional components.

Essential Hooks:
• useState - Add state to functional components
• useEffect - Perform side effects in components
• useContext - Subscribe to React context
• useReducer - Alternative to useState for complex state logic

Rules of Hooks:
• Only call hooks at the top level
• Only call hooks from React functions`,
        questions: reactQuestions
      },
      {
        id: 'module-4',
        title: 'Event Handling',
        description: 'Working with events in React',
        duration: '40 mins',
        completed: false,
        summary: `React events are named using camelCase and you pass a function as the event handler.

Key Points:
• React events use camelCase naming (onClick, onChange)
• Pass functions, not strings: onClick={handleClick}
• Use preventDefault() to prevent default behavior
• Event handlers receive synthetic events compatible across browsers`,
        questions: reactQuestions
      }
    ]
  },
  python: {
    id: 'python-basics',
    topic: 'Python Programming',
    description: 'Learn Python from scratch including syntax, data structures, and OOP concepts',
    createdAt: new Date().toISOString(),
    progress: 0,
    modules: [
      {
        id: 'module-5',
        title: 'Python Basics',
        description: 'Variables, data types, and basic operations',
        duration: '45 mins',
        completed: false,
        summary: `Python is a high-level, interpreted programming language known for its simplicity and readability.

Basic Data Types:
• Integers (int) - Whole numbers
• Floats (float) - Decimal numbers
• Strings (str) - Text data
• Booleans (bool) - True/False values

Variables:
• No need to declare type explicitly
• Use descriptive names (snake_case convention)
• Dynamic typing - variables can change type`,
        questions: pythonQuestions
      },
      {
        id: 'module-6',
        title: 'Control Flow',
        description: 'If statements, loops, and logic',
        duration: '50 mins',
        completed: false,
        summary: `Control flow statements determine the order in which code executes.

Conditional Statements:
• if, elif, else - Execute code based on conditions
• Indentation is crucial in Python (4 spaces recommended)

Loops:
• for loops - Iterate over sequences
• while loops - Repeat while condition is true
• break - Exit loop early
• continue - Skip to next iteration`,
        questions: pythonQuestions
      },
      {
        id: 'module-7',
        title: 'Data Structures',
        description: 'Lists, dictionaries, sets, and tuples',
        duration: '60 mins',
        completed: false,
        summary: `Python provides several built-in data structures for organizing data.

Common Data Structures:
• Lists - Ordered, mutable collections: [1, 2, 3]
• Tuples - Ordered, immutable collections: (1, 2, 3)
• Dictionaries - Key-value pairs: {"name": "John"}
• Sets - Unordered collections of unique items: {1, 2, 3}

Choose based on:
• Mutability requirements
• Ordering needs
• Uniqueness constraints`,
        questions: pythonQuestions
      }
    ]
  },
  ml: {
    id: 'ml-basics',
    topic: 'Machine Learning Fundamentals',
    description: 'Introduction to ML concepts, algorithms, and practical applications',
    createdAt: new Date().toISOString(),
    progress: 0,
    modules: [
      {
        id: 'module-8',
        title: 'Introduction to ML',
        description: 'What is Machine Learning and its types',
        duration: '40 mins',
        completed: false,
        summary: `Machine Learning is a subset of AI that enables systems to learn and improve from experience without being explicitly programmed.

Types of Machine Learning:
• Supervised Learning - Learn from labeled data (classification, regression)
• Unsupervised Learning - Find patterns in unlabeled data (clustering, dimensionality reduction)
• Reinforcement Learning - Learn through trial and error with rewards

Applications:
• Image recognition
• Natural language processing
• Recommendation systems
• Predictive analytics`,
        questions: mlQuestions
      },
      {
        id: 'module-9',
        title: 'Data Preprocessing',
        description: 'Cleaning and preparing data for ML',
        duration: '55 mins',
        completed: false,
        summary: `Data preprocessing is crucial for building effective ML models.

Key Steps:
• Data Cleaning - Handle missing values and outliers
• Feature Scaling - Normalize or standardize features
• Encoding - Convert categorical variables to numerical
• Feature Selection - Choose relevant features

Common Techniques:
• Handling missing data: imputation, deletion
• Scaling: Min-Max, Standard Scaler
• Encoding: One-Hot, Label Encoding`,
        questions: mlQuestions
      },
      {
        id: 'module-10',
        title: 'Supervised Learning Algorithms',
        description: 'Linear Regression, Decision Trees, and more',
        duration: '70 mins',
        completed: false,
        summary: `Supervised learning algorithms learn from labeled training data.

Popular Algorithms:
• Linear Regression - Predict continuous values
• Logistic Regression - Binary classification
• Decision Trees - Tree-based decisions
• Random Forest - Ensemble of decision trees
• Support Vector Machines - Find optimal hyperplane
• Neural Networks - Deep learning models

Choosing an Algorithm:
• Consider data size and dimensionality
• Problem type (classification vs regression)
• Interpretability requirements
• Training time and computational resources`,
        questions: mlQuestions
      }
    ]
  }
};

export function generateLearningPath(topic: string): LearningPath | null {
  const lowerTopic = topic.toLowerCase();
  
  if (lowerTopic.includes('react') || lowerTopic.includes('javascript')) {
    return mockLearningPaths.react;
  } else if (lowerTopic.includes('python')) {
    return mockLearningPaths.python;
  } else if (lowerTopic.includes('machine learning') || lowerTopic.includes('ml') || lowerTopic.includes('ai')) {
    return mockLearningPaths.ml;
  }
  
  return {
    id: `custom-${Date.now()}`,
    topic: topic,
    description: `A comprehensive learning path for ${topic}`,
    createdAt: new Date().toISOString(),
    progress: 0,
    modules: [
      {
        id: 'module-custom-1',
        title: `Introduction to ${topic}`,
        description: `Learn the fundamentals of ${topic}`,
        duration: '45 mins',
        completed: false,
        summary: `This is a comprehensive introduction to ${topic}. 

Key Learning Objectives:
• Understand the basic concepts and terminology
• Learn the fundamental principles
• Explore real-world applications
• Practice with hands-on examples

Getting Started:
• Review the core concepts
• Complete the practice questions
• Apply what you've learned in projects`,
        questions: [
          {
            id: 'custom-q1',
            question: `What is the most important concept in ${topic}?`,
            options: [
              'Foundation principles',
              'Advanced techniques',
              'Tool mastery',
              'Best practices'
            ],
            correctAnswer: 0,
            explanation: 'Understanding foundation principles is crucial for mastering any subject.'
          }
        ]
      },
      {
        id: 'module-custom-2',
        title: `Intermediate ${topic}`,
        description: 'Build on the basics with more advanced concepts',
        duration: '60 mins',
        completed: false,
        summary: `Build upon your foundational knowledge with intermediate concepts.

Topics Covered:
• Advanced techniques and patterns
• Common challenges and solutions
• Best practices and conventions
• Real-world case studies`,
        questions: [
          {
            id: 'custom-q2',
            question: `What is an advanced technique in ${topic}?`,
            options: [
              'Pattern recognition',
              'Basic operations',
              'Simple concepts',
              'Elementary principles'
            ],
            correctAnswer: 0,
            explanation: 'Advanced techniques involve pattern recognition and complex problem-solving.'
          }
        ]
      },
      {
        id: 'module-custom-3',
        title: `Advanced ${topic}`,
        description: 'Master advanced concepts and techniques',
        duration: '75 mins',
        completed: false,
        summary: `Master advanced concepts to become proficient.

Advanced Topics:
• Complex problem solving
• Optimization techniques
• Industry best practices
• Future trends and developments`,
        questions: [
          {
            id: 'custom-q3',
            question: `How do you optimize performance in ${topic}?`,
            options: [
              'Apply optimization algorithms',
              'Use basic methods',
              'Ignore performance',
              'Avoid complexity'
            ],
            correctAnswer: 0,
            explanation: 'Optimization algorithms and techniques are key to high performance.'
          }
        ]
      }
    ]
  };
}
