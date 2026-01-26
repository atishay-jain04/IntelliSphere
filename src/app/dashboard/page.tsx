'use client';

import { useState } from 'react';
import { Book, BarChart, User, Star, Folder, Target, Hand } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import TopicInput from '@/components/TopicInput';
import FileUpload from '@/components/FileUpload';
import { aiService } from '@/lib/aiService';
import { dbService } from '@/lib/dbService';
import { LearningPath } from '@/types';

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [generating, setGenerating] = useState(false);

  const handleGeneratePath = async (topic: string) => {
    if (!user) {
      router.push('/login');
      return;
    }

    setGenerating(true);
    try {
      const newPath = await aiService.generateLearningPath(topic);
      await dbService.createLearningPath(user.$id, newPath);
      router.push('/my-paths');
    } catch (error) {
      console.error('Error generating path:', error);
      alert('Failed to generate learning path. Please check your API key and try again.');
    } finally {
      setGenerating(false);
    }
  };

  const handleLearningPathGenerated = async (path: LearningPath) => {
    if (!user) return;
    
    try {
      await dbService.createLearningPath(user.$id, path);
      router.push('/my-paths');
    } catch (error) {
      console.error('Error saving generated path:', error);
      alert('Failed to save learning path. Please try again.');
    }
  };

  const handleFileUpload = (_fileId: string, _fileName: string) => {
    // File upload handled by FileUpload component
    // This callback can be used for additional processing if needed
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="spinner" />
          <p className="text-xl text-gray-300 animate-pulse">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  // Dashboard for non-authenticated users
  if (!user) {
    return (
      <div className="min-h-screen bg-background page-transition pt-24">
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center py-20">
            <Book className="w-16 h-16 mx-auto mb-6 text-blue-600 dark:text-blue-400" />
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Welcome to IntelliSphere Dashboard
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              Sign in to access your personalized learning dashboard with AI-powered study paths, 
              progress tracking, and analytics.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/signup"
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all font-medium text-lg shadow-lg hover:shadow-xl"
              >
                Create Account
              </Link>
              <Link
                href="/login"
                className="px-8 py-3 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all font-medium text-lg shadow-md border border-gray-200 dark:border-gray-700"
              >
                Sign In
              </Link>
            </div>

            {/* Feature Preview */}
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md border border-gray-200 dark:border-gray-700">
                <Book className="w-8 h-8 mb-3 text-blue-600 dark:text-blue-400" />
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">Learning Paths</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Create and manage AI-generated learning paths
                </p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md border border-gray-200 dark:border-gray-700">
                <BarChart className="w-8 h-8 mb-3 text-green-600 dark:text-green-400" />
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">Track Progress</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Monitor your learning with detailed analytics
                </p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md border border-gray-200 dark:border-gray-700">
                <Target className="w-8 h-8 mb-3 text-purple-600 dark:text-purple-400" />
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">Adaptive Tests</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Practice with difficulty-adjusted questions
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // Dashboard for authenticated users
  return (
    <div className="min-h-screen bg-background page-transition pt-24">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Welcome Header */}
          <div className="relative overflow-hidden animated-gradient rounded-2xl p-8 text-white shadow-2xl border border-white/10 animate-fade-in">
            <div className="absolute inset-0 bg-grid-white opacity-5" />
            <div className="relative z-10">
              <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
                Welcome back, <span className="gradient-text-secondary">{user.name}</span>!
                <Hand className="w-6 h-6 animate-float" />
              </h1>
              <p className="text-gray-300 text-lg">
                Ready to continue your learning journey? Create a new path or manage existing ones.
              </p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-slide-in-up">
            <Link href="/my-paths" className="group glass-strong rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all border border-white/5 hover:border-blue-500/30 card-hover">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-gray-400">My Learning Paths</span>
                <Book className="w-8 h-8 text-blue-400 group-hover:scale-110 transition-transform" />
              </div>
              <div className="text-3xl font-bold gradient-text group-hover:scale-105 transition-transform">View All →</div>
            </Link>

            <Link href="/progress" className="group glass-strong rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all border border-white/5 hover:border-green-500/30 card-hover">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-gray-400">Progress & Analytics</span>
                <BarChart className="w-8 h-8 text-green-400 group-hover:scale-110 transition-transform" />
              </div>
              <div className="text-3xl font-bold text-green-400 group-hover:scale-105 transition-transform">View Stats →</div>
            </Link>

            <div className="glass-strong rounded-2xl p-6 shadow-xl border border-white/5 hover:border-purple-500/30 transition-all">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-gray-400">Account</span>
                <User className="w-8 h-8 text-purple-400" />
              </div>
              <div className="text-lg font-medium text-gray-300 truncate">{user.email}</div>
            </div>
          </div>

          {/* Create New Path Section */}
          <div className="glass-strong rounded-2xl p-8 shadow-xl border border-white/5 animate-scale-in">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
                <Star className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white">
                Create New Learning Path
              </h2>
            </div>
            <p className="text-gray-400 mb-6">
              Enter any topic and get a personalized learning path with summaries and practice questions
            </p>

            <TopicInput onGeneratePath={handleGeneratePath} />

            {generating && (
              <div className="mt-6 text-center py-8 glass rounded-2xl border border-blue-500/30 animate-pulse-glow">
                <div className="spinner mx-auto mb-4"></div>
                <p className="text-blue-300 font-semibold text-lg">Generating your personalized learning path with AI...</p>
                <p className="text-blue-400 text-sm mt-2">This may take a few seconds</p>
              </div>
            )}
          </div>

          {/* Upload Materials Section */}
          <div className="glass-strong rounded-2xl p-8 shadow-xl border border-white/5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center shadow-lg">
                <Folder className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white">
                Or Upload Study Materials
              </h2>
            </div>
            <p className="text-gray-400 mb-6">
              Upload your documents and let AI create a structured learning path for you
            </p>
            <FileUpload
              onUploadComplete={handleFileUpload}
              onLearningPathGenerated={handleLearningPathGenerated}
            />
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link
              href="/my-paths"
              className="group relative overflow-hidden glass-strong rounded-2xl p-8 border border-purple-500/20 hover:border-purple-500/40 transition-all card-hover"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative flex items-center gap-4">
                <Book className="w-12 h-12 text-purple-400 group-hover:scale-110 transition-transform" />
                <div>
                  <h3 className="font-bold text-white mb-1 text-xl group-hover:text-purple-300 transition-colors">Browse My Paths</h3>
                  <p className="text-sm text-gray-400 group-hover:text-gray-300">View and continue your learning paths</p>
                </div>
              </div>
            </Link>

            <Link
              href="/progress"
              className="group relative overflow-hidden glass-strong rounded-2xl p-8 border border-blue-500/20 hover:border-blue-500/40 transition-all card-hover"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative flex items-center gap-4">
                <BarChart className="w-12 h-12 text-blue-400 group-hover:scale-110 transition-transform" />
                <div>
                  <h3 className="font-bold text-white mb-1 text-xl group-hover:text-blue-300 transition-colors">View Analytics</h3>
                  <p className="text-sm text-gray-400 group-hover:text-gray-300">Track your learning progress and performance</p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
