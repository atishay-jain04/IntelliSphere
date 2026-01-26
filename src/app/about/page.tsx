'use client';

import { Book, Route, File, Target, BarChart, Scale, Upload, Rocket, React as ReactIcon, Brain, Shield, Palette } from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background pt-24">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <Book className="w-16 h-16 mx-auto mb-6 text-blue-600 dark:text-blue-400" />
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">IntelliSphere</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Your AI-powered study companion designed to transform the way you learn
          </p>
        </div>

        {/* Mission Section */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg border border-gray-200 dark:border-gray-700 mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Our Mission</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
            IntelliSphere aims to democratize education by providing intelligent, personalized learning experiences 
            powered by AI. We believe that every student deserves a study companion that understands their unique 
            learning style and adapts to their needs.
          </p>
        </div>

        {/* Features Grid */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">What We Offer</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md border border-gray-200 dark:border-gray-700">
              <Route className="w-10 h-10 mb-4 text-blue-600 dark:text-blue-400" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">AI Learning Paths</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Generate personalized, structured learning roadmaps for any topic with AI-powered module breakdown.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md border border-gray-200 dark:border-gray-700">
              <File className="w-10 h-10 mb-4 text-purple-600 dark:text-purple-400" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Smart Summaries</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Get concise, comprehensive summaries for each learning module powered by Gemini AI.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md border border-gray-200 dark:border-gray-700">
              <Target className="w-10 h-10 mb-4 text-orange-600 dark:text-orange-400" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Practice Questions</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Test your knowledge with AI-generated practice questions and receive instant feedback.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md border border-gray-200 dark:border-gray-700">
              <BarChart className="w-10 h-10 mb-4 text-green-600 dark:text-green-400" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Analytics Dashboard</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Track your progress with detailed analytics, performance insights, and visual graphs.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md border border-gray-200 dark:border-gray-700">
              <Scale className="w-10 h-10 mb-4 text-yellow-600 dark:text-yellow-400" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Adaptive Learning</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Difficulty automatically adjusts based on your performance for optimal learning outcomes.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md border border-gray-200 dark:border-gray-700">
              <Upload className="w-10 h-10 mb-4 text-indigo-600 dark:text-indigo-400" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Material Upload</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Upload your study materials and let AI create structured learning paths automatically.
              </p>
            </div>
          </div>
        </div>

        {/* Technology Stack */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-8 text-white shadow-lg mb-12">
          <h2 className="text-3xl font-bold mb-6 text-center">Built With Modern Technology</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <ReactIcon className="w-8 h-8 mx-auto mb-2 text-white" />
              <div className="font-semibold">Next.js</div>
              <div className="text-sm text-blue-100">React Framework</div>
            </div>
            <div>
              <Brain className="w-8 h-8 mx-auto mb-2 text-white" />
              <div className="font-semibold">Gemini AI</div>
              <div className="text-sm text-blue-100">Google AI</div>
            </div>
            <div>
              <Shield className="w-8 h-8 mx-auto mb-2 text-white" />
              <div className="font-semibold">Appwrite</div>
              <div className="text-sm text-blue-100">Backend Services</div>
            </div>
            <div>
              <Palette className="w-8 h-8 mx-auto mb-2 text-white" />
              <div className="font-semibold">Tailwind CSS</div>
              <div className="text-sm text-blue-100">Styling</div>
            </div>
          </div>
        </div>

        {/* Development Phases */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg border border-gray-200 dark:border-gray-700 mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Development Journey</h2>
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
              <div className="text-2xl">✅</div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white">Phase 1: Frontend Prototype</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Built core UI with static data and local storage</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
              <div className="text-2xl">✅</div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white">Phase 2: Backend Integration</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Integrated Appwrite for auth, database, and storage</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
              <div className="text-2xl">✅</div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white">Phase 3: AI Integration</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Connected Gemini AI for content generation</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
              <div className="text-2xl">✅</div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white">Phase 4: Adaptive Learning & Analytics</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Implemented analytics dashboard and difficulty adjustment</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <Rocket className="w-8 h-8 text-blue-600 dark:text-blue-400" />
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white">Phase 5: Deployment & Optimization</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Final polish and production deployment (In Progress)</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl p-12 text-white shadow-lg">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Learning?</h2>
          <p className="text-xl mb-8 text-purple-100">
            Join IntelliSphere today and experience the future of education
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/signup"
              className="px-8 py-3 bg-white text-purple-600 rounded-lg hover:bg-gray-100 transition-all font-medium text-lg shadow-lg"
            >
              Get Started Free
            </Link>
            <Link
              href="/dashboard"
              className="px-8 py-3 bg-purple-700 text-white rounded-lg hover:bg-purple-800 transition-all font-medium text-lg border-2 border-white"
            >
              View Dashboard
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
