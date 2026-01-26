'use client';

import { useState, useEffect, Suspense } from 'react';
import { BarChart, Book, Star } from 'lucide-react';
import { LearningPath } from '@/types';
import { dbService } from '@/lib/dbService';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter, useSearchParams } from 'next/navigation';
import AnalyticsDashboard from '@/components/AnalyticsDashboard';
import Link from 'next/link';

function ProgressPageContent() {
  const [learningPaths, setLearningPaths] = useState<LearningPath[]>([]);
  const [selectedPath, setSelectedPath] = useState<LearningPath | null>(null);
  const [loading, setLoading] = useState(true);
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
      return;
    }
    if (user) {
      loadData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, authLoading, router]);

  const loadData = async () => {
    if (!user) return;
    
    setLoading(true);
    try {
      const paths = await dbService.getLearningPaths(user.$id);
      setLearningPaths(paths);

      // Check if there's a pathId in URL params
      const pathId = searchParams?.get('pathId');
      if (pathId) {
        const path = paths.find(p => p.id === pathId);
        if (path) {
          setSelectedPath(path);
        } else if (paths.length > 0) {
          setSelectedPath(paths[0]);
        }
      } else if (paths.length > 0) {
        setSelectedPath(paths[0]);
      }
    } catch (error) {
      console.error('Error loading paths:', error);
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="spinner" />
          <p className="text-xl text-gray-300 animate-pulse">Loading analytics...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null; // Will redirect in useEffect
  }

  return (
    <div className="min-h-screen bg-background pt-24">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Progress & Analytics</h1>
              <p className="text-gray-600 dark:text-gray-300 mt-2">Track your learning journey and performance</p>
            </div>
            <Link
              href="/my-paths"
              className="px-4 py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 rounded-lg transition-colors font-medium"
            >
              ← Back to Paths
            </Link>
          </div>

          {learningPaths.length === 0 ? (
            <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600">
              <BarChart className="w-16 h-16 mx-auto mb-4 text-blue-600 dark:text-blue-400" />
              <h3 className="text-2xl font-semibold text-gray-700 dark:text-gray-200 mb-2">
                No analytics yet
              </h3>
              <p className="text-gray-500 dark:text-gray-400 mb-6">
                Create a learning path and start answering questions to see your progress
              </p>
              <Link
                href="/dashboard"
                className="inline-block px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all font-medium"
              >
                Create Learning Path
              </Link>
            </div>
          ) : (
            <>
              {/* Path Selector */}
              {learningPaths.length > 1 && (
                <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md border border-gray-200 dark:border-gray-700">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Select Learning Path
                  </label>
                  <select
                    value={selectedPath?.id || ''}
                    onChange={(e) => {
                      const path = learningPaths.find(p => p.id === e.target.value);
                      if (path) setSelectedPath(path);
                    }}
                    className="w-full md:w-auto px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  >
                    {learningPaths.map((path) => (
                      <option key={path.id} value={path.id}>
                        {path.topic}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Analytics Dashboard */}
              {selectedPath ? (
                <AnalyticsDashboard path={selectedPath} userId={user.$id} />
              ) : (
                <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                  <p className="text-gray-600 dark:text-gray-300">Select a learning path to view analytics</p>
                </div>
              )}

              {/* Overall Stats Summary */}
              <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md border border-gray-200 dark:border-gray-700">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Overall Summary</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div className="text-4xl font-bold text-blue-600 mb-2">
                      {learningPaths.length}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Total Learning Paths</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="text-4xl font-bold text-green-600 mb-2">
                      {learningPaths.reduce((sum, path) => 
                        sum + path.modules.filter(m => m.completed).length, 0
                      )}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Modules Completed</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                    <div className="text-4xl font-bold text-purple-600 mb-2">
                      {learningPaths.reduce((sum, path) => 
                        sum + path.modules.reduce((mSum, m) => 
                          mSum + (m.questions?.filter(q => q.answered !== undefined).length || 0), 0
                        ), 0
                      )}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Questions Answered</div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Link 
                  href="/my-paths"
                  className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-lg p-6 border-2 border-blue-200 dark:border-blue-700 hover:border-blue-400 dark:hover:border-blue-500 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <Book className="w-10 h-10 text-blue-600 dark:text-blue-400" />
                    <div>
                      <h3 className="font-bold text-gray-900 dark:text-white mb-1">Continue Learning</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Go back to your learning paths</p>
                    </div>
                  </div>
                </Link>

                <Link 
                  href="/dashboard"
                  className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg p-6 border-2 border-purple-200 dark:border-purple-700 hover:border-purple-400 dark:hover:border-purple-500 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <Star className="w-10 h-10 text-purple-600 dark:text-purple-400" />
                    <div>
                      <h3 className="font-bold text-gray-900 dark:text-white mb-1">Create New Path</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Start a new learning journey</p>
                    </div>
                  </div>
                </Link>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default function ProgressPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 flex items-center justify-center">
        <div className="text-xl text-gray-600 dark:text-gray-300">Loading...</div>
      </div>
    }>
      <ProgressPageContent />
    </Suspense>
  );
}
