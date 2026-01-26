'use client';

import { useState, useEffect } from 'react';
import { Book, BarChart } from 'lucide-react';
import { LearningPath, LearningPathModule } from '@/types';
import { aiService } from '@/lib/aiService';
import { dbService } from '@/lib/dbService';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import LearningPathCard from '@/components/LearningPathCard';
import ModuleCard from '@/components/ModuleCard';
import ModuleDetail from '@/components/ModuleDetail';
import ProgressTracker from '@/components/ProgressTracker';
import Link from 'next/link';

type View = 'list' | 'path' | 'module';

export default function MyPathsPage() {
  const [currentView, setCurrentView] = useState<View>('list');
  const [learningPaths, setLearningPaths] = useState<LearningPath[]>([]);
  const [currentPath, setCurrentPath] = useState<LearningPath | null>(null);
  const [selectedModule, setSelectedModule] = useState<LearningPathModule | null>(null);
  const [enrichingModule, setEnrichingModule] = useState(false);
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
      return;
    }
    if (user) {
      loadLearningPaths();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, loading, router]);

  const loadLearningPaths = async () => {
    if (!user) return;
    try {
      const paths = await dbService.getLearningPaths(user.$id);
      setLearningPaths(paths);
    } catch (error) {
      console.error('Error loading paths:', error);
    }
  };

  const handleSelectPath = (path: LearningPath) => {
    setCurrentPath(path);
    setCurrentView('path');
  };

  const handleDeletePath = async (path: LearningPath & { documentId?: string }) => {
    if (!user || !path.documentId) return;
    
    const confirmDelete = confirm(`Delete "${path.topic}"? This action cannot be undone.`);
    if (!confirmDelete) return;

    try {
      await dbService.deleteLearningPath(path.documentId);
      setLearningPaths(learningPaths.filter(p => p.id !== path.id));
      if (currentPath?.id === path.id) {
        setCurrentPath(null);
        setCurrentView('list');
      }
    } catch (error) {
      console.error('Error deleting path:', error);
      alert('Failed to delete learning path. Please try again.');
    }
  };

  const handleSelectModule = async (module: LearningPathModule) => {
    if (!currentPath || !user) return;

    if (!module.summary || !module.questions || module.questions.length === 0) {
      setEnrichingModule(true);
      try {
        const enrichedModule = await aiService.enrichModule(module);
        
        // Use functional update to avoid race conditions
        setCurrentPath(prevPath => {
          if (!prevPath) return prevPath;
          
          const moduleIndex = prevPath.modules.findIndex(m => m.id === module.id);
          if (moduleIndex !== -1) {
            const updatedModules = [...prevPath.modules];
            updatedModules[moduleIndex] = enrichedModule;
            
            const updatedPath = {
              ...prevPath,
              modules: updatedModules
            };
            
            // Save to database
            const pathWithDoc = updatedPath as LearningPath & { documentId?: string };
            if (pathWithDoc.documentId) {
              dbService.updateLearningPath(pathWithDoc.documentId, updatedPath)
                .catch(error => {
                  console.error('Error updating learning path:', error);
                });
            }
            
            setSelectedModule(enrichedModule);
            return updatedPath;
          }
          return prevPath;
        });
      } catch (error) {
        console.error('Error enriching module:', error);
        alert('Failed to generate module content. Please try again.');
        setSelectedModule(module);
      } finally {
        setEnrichingModule(false);
      }
    } else {
      setSelectedModule(module);
    }
    
    setCurrentView('module');
  };

  const handleToggleModuleComplete = async (moduleId: string) => {
    if (!currentPath || !user) return;

    // Use functional update to avoid race conditions
    setCurrentPath(prevPath => {
      if (!prevPath) return prevPath;
      
      const targetModule = prevPath.modules.find(m => m.id === moduleId);
      if (!targetModule) return prevPath;

      const updatedModules = prevPath.modules.map(m => 
        m.id === moduleId ? { ...m, completed: !m.completed } : m
      );
      
      const completedCount = updatedModules.filter(m => m.completed).length;
      const progress = prevPath.modules.length > 0 
        ? Math.round((completedCount / prevPath.modules.length) * 100)
        : 0;

      const updatedPath = {
        ...prevPath,
        modules: updatedModules,
        progress
      };

      // Save to database asynchronously
      const pathWithDoc = updatedPath as LearningPath & { documentId?: string };
      if (pathWithDoc.documentId) {
        dbService.updateLearningPath(pathWithDoc.documentId, updatedPath)
          .then(() => {
            loadLearningPaths().catch(error => {
              console.error('Error reloading paths:', error);
            });
          })
          .catch(error => {
            console.error('Error updating module:', error);
          });
      }

      return updatedPath;
    });
  };

  const handleAnswerQuestion = async (moduleId: string, questionId: string, answer: number) => {
    if (!currentPath || !user) return;

    // Use functional update to avoid race conditions
    setCurrentPath(prevPath => {
      if (!prevPath) return prevPath;

      const targetModule = prevPath.modules.find(m => m.id === moduleId);
      if (!targetModule || !targetModule.questions) return prevPath;

      const question = targetModule.questions.find(q => q.id === questionId);
      if (!question) return prevPath;

      // Update question
      const updatedQuestions = targetModule.questions.map(q =>
        q.id === questionId
          ? { ...q, answered: answer, isCorrect: answer === q.correctAnswer }
          : q
      );

      // Update module
      const updatedModules = prevPath.modules.map(m =>
        m.id === moduleId
          ? { ...m, questions: updatedQuestions }
          : m
      );

      const updatedPath = {
        ...prevPath,
        modules: updatedModules
      };

      // Update selected module if it's the one being answered
      const updatedModule = updatedModules.find(m => m.id === moduleId);
      if (updatedModule) {
        setSelectedModule(updatedModule);
      }

      // Save to database asynchronously
      const pathWithDoc = updatedPath as LearningPath & { documentId?: string };
      if (pathWithDoc.documentId) {
        dbService.updateLearningPath(pathWithDoc.documentId, updatedPath)
          .catch(error => {
            console.error('Error updating question:', error);
          });
      }

      return updatedPath;
    });
  };

  const handleBackToModules = () => {
    setSelectedModule(null);
    setCurrentView('path');
  };

  const handleBackToList = () => {
    setCurrentPath(null);
    setSelectedModule(null);
    setCurrentView('list');
  };

  const handleViewAnalytics = () => {
    if (!currentPath) return;
    router.push(`/progress?pathId=${currentPath.id}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="spinner" />
          <p className="text-xl text-gray-300 animate-pulse">Loading your paths...</p>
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
        {currentView === 'list' ? (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Learning Paths</h1>
                <p className="text-gray-600 dark:text-gray-300 mt-2">Manage and continue your learning journeys</p>
              </div>
              <Link
                href="/dashboard"
                className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all font-medium shadow-md hover:shadow-lg"
              >
                + Create New Path
              </Link>
            </div>

            {learningPaths.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {learningPaths.map((path) => (
                  <LearningPathCard
                    key={path.id}
                    path={path}
                    onSelect={() => handleSelectPath(path)}
                    onDelete={() => handleDeletePath(path as LearningPath & { documentId?: string })}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600">
                <Book className="w-16 h-16 mx-auto mb-4 text-blue-600 dark:text-blue-400" />
                <h3 className="text-2xl font-semibold text-gray-700 dark:text-gray-200 mb-2">
                  No learning paths yet
                </h3>
                <p className="text-gray-500 dark:text-gray-400 mb-6">
                  Create your first learning path to get started
                </p>
                <Link
                  href="/dashboard"
                  className="inline-block px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all font-medium"
                >
                  Create Learning Path
                </Link>
              </div>
            )}
          </div>
        ) : currentView === 'path' && currentPath ? (
          <div className="space-y-8">
            <div className="flex items-start justify-between">
              <button
                onClick={handleBackToList}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 rounded-lg transition-colors font-medium"
              >
                ← Back to All Paths
              </button>
              <button
                onClick={handleViewAnalytics}
                className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all font-medium shadow-md hover:shadow-lg flex items-center gap-2"
              >
                <BarChart className="w-5 h-5 inline mr-2" />
                View Analytics
              </button>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{currentPath.topic}</h2>
              <p className="text-gray-600 dark:text-gray-300">{currentPath.description}</p>
            </div>

            <ProgressTracker path={currentPath} />

            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Learning Modules</h3>
              
              {enrichingModule && (
                <div className="mb-4 p-4 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="animate-spin h-6 w-6 border-3 border-purple-600 border-t-transparent rounded-full"></div>
                    <div>
                      <p className="text-purple-800 dark:text-purple-300 font-medium">Generating module content with AI...</p>
                      <p className="text-purple-600 dark:text-purple-400 text-sm">Creating summary and practice questions</p>
                    </div>
                  </div>
                </div>
              )}
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentPath.modules.map((module) => (
                  <ModuleCard
                    key={module.id}
                    module={module}
                    onSelect={() => handleSelectModule(module)}
                    onToggleComplete={() => handleToggleModuleComplete(module.id)}
                  />
                ))}
              </div>
            </div>
          </div>
        ) : currentView === 'module' && selectedModule && currentPath ? (
          <ModuleDetail
            module={selectedModule}
            onBack={handleBackToModules}
            onAnswerQuestion={(questionId, answer) =>
              handleAnswerQuestion(selectedModule.id, questionId, answer)
            }
          />
        ) : null}
      </main>
    </div>
  );
}
