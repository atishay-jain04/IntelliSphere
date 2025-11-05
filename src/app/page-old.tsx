'use client';

import { useState, useEffect } from 'react';
import { LearningPath, LearningPathModule } from '@/types';
import { aiService } from '@/lib/aiService';
import { dbService } from '@/lib/dbService';
import { useAuth } from '@/contexts/AuthContext';
import Navbar from '@/components/Navbar';
import TopicInput from '@/components/TopicInput';
import LearningPathCard from '@/components/LearningPathCard';
import ModuleCard from '@/components/ModuleCard';
import ModuleDetail from '@/components/ModuleDetail';
import ProgressTracker from '@/components/ProgressTracker';
import AuthModal from '@/components/AuthModal';
import FileUpload from '@/components/FileUpload';
import AnalyticsDashboard from '@/components/AnalyticsDashboard';

type View = 'home' | 'path' | 'module' | 'analytics';

export default function Home() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [learningPaths, setLearningPaths] = useState<LearningPath[]>([]);
  const [currentPath, setCurrentPath] = useState<LearningPath | null>(null);
  const [selectedModule, setSelectedModule] = useState<LearningPathModule | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [enrichingModule, setEnrichingModule] = useState(false);
  const { user, loading: authLoading } = useAuth();

  useEffect(() => {
    if (user) {
      loadLearningPaths();
    }
  }, [user]);

  const loadLearningPaths = async () => {
    if (!user) return;
    try {
      const paths = await dbService.getLearningPaths(user.$id);
      setLearningPaths(paths);
    } catch (error) {
      console.error('Error loading paths:', error);
    }
  };

  const handleGeneratePath = async (topic: string) => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }

    setGenerating(true);
    try {
      // Generate learning path using AI
      const newPath = await aiService.generateLearningPath(topic);
      
      // Save to database
      await dbService.createLearningPath(user.$id, newPath);
      await loadLearningPaths();
      setCurrentPath(newPath);
      setCurrentView('path');
    } catch (error) {
      console.error('Error generating path:', error);
      alert('Failed to generate learning path. Please check your API key and try again.');
    } finally {
      setGenerating(false);
    }
  };

  const handleSelectPath = (path: LearningPath) => {
    setCurrentPath(path);
    setCurrentView('path');
  };

  const handleDeletePath = async (path: LearningPath & { documentId?: string }) => {
    if (!user || !path.documentId) return;
    
    try {
      await dbService.deleteLearningPath(path.documentId);
      setLearningPaths(learningPaths.filter(p => p.id !== path.id));
      if (currentPath?.id === path.id) {
        setCurrentPath(null);
        setCurrentView('home');
      }
    } catch (error) {
      console.error('Error deleting path:', error);
    }
  };

  const handleSelectModule = async (module: LearningPathModule) => {
    if (!currentPath || !user) return;

    // If module doesn't have summary and questions, generate them
    if (!module.summary || !module.questions || module.questions.length === 0) {
      setEnrichingModule(true);
      try {
        // Enrich module with AI-generated content
        const enrichedModule = await aiService.enrichModule(module);
        
        // Update the module in the current path
        const moduleIndex = currentPath.modules.findIndex(m => m.id === module.id);
        if (moduleIndex !== -1) {
          currentPath.modules[moduleIndex] = enrichedModule;
          
          // Save updated path to database
          const pathWithDoc = currentPath as LearningPath & { documentId?: string };
          if (pathWithDoc.documentId) {
            await dbService.updateLearningPath(pathWithDoc.documentId, currentPath);
          }
          
          setCurrentPath({ ...currentPath });
          setSelectedModule(enrichedModule);
        }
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

    const targetModule = currentPath.modules.find(m => m.id === moduleId);
    if (targetModule) {
      targetModule.completed = !targetModule.completed;
      
      const completedCount = currentPath.modules.filter(m => m.completed).length;
      currentPath.progress = Math.round((completedCount / currentPath.modules.length) * 100);

      const pathWithDoc = currentPath as LearningPath & { documentId?: string };
      if (pathWithDoc.documentId) {
        try {
          await dbService.updateLearningPath(pathWithDoc.documentId, currentPath);
          await loadLearningPaths();
          setCurrentPath(currentPath);
        } catch (error) {
          console.error('Error updating module:', error);
        }
      }
    }
  };

  const handleAnswerQuestion = async (moduleId: string, questionId: string, answer: number) => {
    if (!currentPath || !user) return;

    const targetModule = currentPath.modules.find(m => m.id === moduleId);
    if (!targetModule || !targetModule.questions) return;

    const question = targetModule.questions.find(q => q.id === questionId);
    if (question) {
      question.answered = answer;
      question.isCorrect = answer === question.correctAnswer;

      const pathWithDoc = currentPath as LearningPath & { documentId?: string };
      if (pathWithDoc.documentId) {
        try {
          await dbService.updateLearningPath(pathWithDoc.documentId, currentPath);
          setCurrentPath({ ...currentPath });
          const updatedModule = currentPath.modules.find(m => m.id === moduleId);
          if (updatedModule) {
            setSelectedModule(updatedModule);
          }
        } catch (error) {
          console.error('Error updating question:', error);
        }
      }
    }
  };

  const handleBackToModules = () => {
    setSelectedModule(null);
    setCurrentView('path');
  };

  const handleBackToHome = () => {
    setCurrentPath(null);
    setSelectedModule(null);
    setCurrentView('home');
  };

  const handleViewAnalytics = () => {
    if (!currentPath) return;
    setCurrentView('analytics');
  };

  const handleBackToPath = () => {
    setCurrentView('path');
  };

  const handleFileUpload = (fileId: string, fileName: string) => {
    console.log('File uploaded:', fileId, fileName);
  };

  const handleLearningPathGenerated = async (path: LearningPath) => {
    if (!user) return;
    
    try {
      await dbService.createLearningPath(user.$id, path);
      await loadLearningPaths();
      setCurrentPath(path);
      setCurrentView('path');
    } catch (error) {
      console.error('Error saving generated path:', error);
      alert('Failed to save learning path. Please try again.');
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <Navbar 
        onNavigate={handleBackToHome}
        currentView={currentView}
        pathsCount={learningPaths.length}
        onAuthClick={() => setShowAuthModal(true)}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!user ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-6">🎓</div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Welcome to IntelliSphere
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Your AI-powered study companion. Sign in to create personalized learning paths, 
              track your progress, and upload study materials.
            </p>
            <button
              onClick={() => setShowAuthModal(true)}
              className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all font-medium text-lg shadow-lg hover:shadow-xl"
            >
              Get Started
            </button>
          </div>
        ) : currentView === 'home' ? (
          <div className="space-y-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Start Your Learning Journey
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Enter any topic and get a personalized learning path with summaries and practice questions
              </p>
            </div>

            <TopicInput onGeneratePath={handleGeneratePath} />
            
            {generating && (
              <div className="text-center py-8 bg-blue-50 rounded-lg border border-blue-200">
                <div className="animate-spin h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"></div>
                <p className="text-blue-800 font-medium">Generating your personalized learning path with AI...</p>
                <p className="text-blue-600 text-sm mt-2">This may take a few seconds</p>
              </div>
            )}

            <div className="mt-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Or Upload Study Materials</h3>
              <FileUpload 
                onUploadComplete={handleFileUpload}
                onLearningPathGenerated={handleLearningPathGenerated}
              />
            </div>

            {learningPaths.length > 0 && (
              <div className="mt-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Learning Paths</h2>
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
              </div>
            )}

            {learningPaths.length === 0 && (
              <div className="mt-12 text-center py-12 bg-white rounded-lg border-2 border-dashed border-gray-300">
                <div className="text-6xl mb-4">📚</div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  No learning paths yet
                </h3>
                <p className="text-gray-500">
                  Enter a topic above or upload materials to generate your first learning path
                </p>
              </div>
            )}
          </div>
        ) : currentView === 'path' && currentPath ? (
          <div className="space-y-8">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">{currentPath.topic}</h2>
                <p className="text-gray-600">{currentPath.description}</p>
              </div>
              <button
                onClick={handleViewAnalytics}
                className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all font-medium shadow-md hover:shadow-lg flex items-center gap-2"
              >
                📊 View Analytics
              </button>
            </div>

            <ProgressTracker path={currentPath} />

            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Learning Modules</h3>
              
              {enrichingModule && (
                <div className="mb-4 p-4 bg-purple-50 border border-purple-200 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="animate-spin h-6 w-6 border-3 border-purple-600 border-t-transparent rounded-full"></div>
                    <div>
                      <p className="text-purple-800 font-medium">Generating module content with AI...</p>
                      <p className="text-purple-600 text-sm">Creating summary and practice questions</p>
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
        ) : currentView === 'analytics' && currentPath && user ? (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <button
                onClick={handleBackToPath}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors font-medium"
              >
                ← Back to Modules
              </button>
            </div>
            <AnalyticsDashboard path={currentPath} userId={user.$id} />
          </div>
        ) : null}
      </main>

      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-600 text-sm">
            IntelliSphere - Phase 4: Adaptive Learning & Analytics 📊
          </p>
        </div>
      </footer>

      <AuthModal 
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />
    </div>
  );
}
