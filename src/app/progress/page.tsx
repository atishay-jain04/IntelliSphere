'use client';

import { useState, useEffect } from 'react';
import { LearningPath } from '@/types';
import { dbService } from '@/lib/dbService';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter, useSearchParams } from 'next/navigation';
import AnalyticsDashboard from '@/components/AnalyticsDashboard';
import Link from 'next/link';

export default function ProgressPage() {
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
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return null; // Will redirect in useEffect
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Progress & Analytics</h1>
              <p className="text-gray-600 mt-2">Track your learning journey and performance</p>
            </div>
            <Link
              href="/my-paths"
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors font-medium"
            >
              ← Back to Paths
            </Link>
          </div>

          {learningPaths.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-lg border-2 border-dashed border-gray-300">
              <div className="text-6xl mb-4">📊</div>
              <h3 className="text-2xl font-semibold text-gray-700 mb-2">
                No analytics yet
              </h3>
              <p className="text-gray-500 mb-6">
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
                <div className="bg-white rounded-lg p-4 shadow-md border border-gray-200">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Learning Path
                  </label>
                  <select
                    value={selectedPath?.id || ''}
                    onChange={(e) => {
                      const path = learningPaths.find(p => p.id === e.target.value);
                      if (path) setSelectedPath(path);
                    }}
                    className="w-full md:w-auto px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
                  <p className="text-gray-600">Select a learning path to view analytics</p>
                </div>
              )}

              {/* Overall Stats Summary */}
              <div className="bg-white rounded-lg p-6 shadow-md border border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Overall Summary</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-4xl font-bold text-blue-600 mb-2">
                      {learningPaths.length}
                    </div>
                    <div className="text-sm text-gray-600">Total Learning Paths</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-4xl font-bold text-green-600 mb-2">
                      {learningPaths.reduce((sum, path) => 
                        sum + path.modules.filter(m => m.completed).length, 0
                      )}
                    </div>
                    <div className="text-sm text-gray-600">Modules Completed</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-4xl font-bold text-purple-600 mb-2">
                      {learningPaths.reduce((sum, path) => 
                        sum + path.modules.reduce((mSum, m) => 
                          mSum + (m.questions?.filter(q => q.answered !== undefined).length || 0), 0
                        ), 0
                      )}
                    </div>
                    <div className="text-sm text-gray-600">Questions Answered</div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Link 
                  href="/my-paths"
                  className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-6 border-2 border-blue-200 hover:border-blue-400 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="text-4xl">📚</div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">Continue Learning</h3>
                      <p className="text-sm text-gray-600">Go back to your learning paths</p>
                    </div>
                  </div>
                </Link>

                <Link 
                  href="/dashboard"
                  className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-6 border-2 border-purple-200 hover:border-purple-400 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="text-4xl">✨</div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">Create New Path</h3>
                      <p className="text-sm text-gray-600">Start a new learning journey</p>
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
