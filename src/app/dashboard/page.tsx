'use client';

import { useState } from 'react';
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

  const handleFileUpload = (fileId: string, fileName: string) => {
    console.log('File uploaded:', fileId, fileName);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  // Dashboard for non-authenticated users
  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center py-20">
            <div className="text-6xl mb-6">🎓</div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Welcome to IntelliSphere Dashboard
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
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
                className="px-8 py-3 bg-white text-gray-700 rounded-lg hover:bg-gray-50 transition-all font-medium text-lg shadow-md border border-gray-200"
              >
                Sign In
              </Link>
            </div>

            {/* Feature Preview */}
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="bg-white rounded-lg p-6 shadow-md border border-gray-200">
                <div className="text-3xl mb-3">📚</div>
                <h3 className="font-bold text-gray-900 mb-2">Learning Paths</h3>
                <p className="text-sm text-gray-600">
                  Create and manage AI-generated learning paths
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-md border border-gray-200">
                <div className="text-3xl mb-3">📊</div>
                <h3 className="font-bold text-gray-900 mb-2">Track Progress</h3>
                <p className="text-sm text-gray-600">
                  Monitor your learning with detailed analytics
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-md border border-gray-200">
                <div className="text-3xl mb-3">🎯</div>
                <h3 className="font-bold text-gray-900 mb-2">Adaptive Tests</h3>
                <p className="text-sm text-gray-600">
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Welcome Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-8 text-white shadow-lg">
            <h1 className="text-3xl font-bold mb-2">
              Welcome back, {user.name}! 👋
            </h1>
            <p className="text-blue-100">
              Ready to continue your learning journey? Create a new path or manage existing ones.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link href="/my-paths" className="bg-white rounded-lg p-6 shadow-md border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-600">My Learning Paths</span>
                <span className="text-2xl">📚</span>
              </div>
              <div className="text-3xl font-bold text-blue-600">View All →</div>
            </Link>

            <Link href="/progress" className="bg-white rounded-lg p-6 shadow-md border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-600">Progress & Analytics</span>
                <span className="text-2xl">📊</span>
              </div>
              <div className="text-3xl font-bold text-green-600">View Stats →</div>
            </Link>

            <div className="bg-white rounded-lg p-6 shadow-md border border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-600">Account</span>
                <span className="text-2xl">👤</span>
              </div>
              <div className="text-lg font-medium text-gray-700">{user.email}</div>
            </div>
          </div>

          {/* Create New Path Section */}
          <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Create New Learning Path
            </h2>
            <p className="text-gray-600 mb-6">
              Enter any topic and get a personalized learning path with summaries and practice questions
            </p>

            <TopicInput onGeneratePath={handleGeneratePath} />
            
            {generating && (
              <div className="mt-6 text-center py-8 bg-blue-50 rounded-lg border border-blue-200">
                <div className="animate-spin h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"></div>
                <p className="text-blue-800 font-medium">Generating your personalized learning path with AI...</p>
                <p className="text-blue-600 text-sm mt-2">This may take a few seconds</p>
              </div>
            )}
          </div>

          {/* Upload Materials Section */}
          <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Or Upload Study Materials
            </h2>
            <p className="text-gray-600 mb-6">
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
              className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-6 border-2 border-purple-200 hover:border-purple-400 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="text-4xl">📚</div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">Browse My Paths</h3>
                  <p className="text-sm text-gray-600">View and continue your learning paths</p>
                </div>
              </div>
            </Link>

            <Link 
              href="/progress"
              className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-6 border-2 border-blue-200 hover:border-blue-400 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="text-4xl">📊</div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">View Analytics</h3>
                  <p className="text-sm text-gray-600">Track your learning progress and performance</p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
